import asyncio

from backend.core.database.manager import Database
from backend.core.database.manager import database_manager as dbm
from backend.core.database.exceptions import NotFound, Conflict
from backend.models.common.counter_model import Counter
from backend.core.config import settings


class CounterService():
    def __init__(self):
        self._db:Database = None

    async def _get_db(self) -> Database:
        """Helper para obtener la DB solo si es necesario"""
        if self._db is None:
            self._db = await dbm.get_database(settings.DB_NAME)
        return self._db


    async def get_next_id(self, counter_id:str, max_retries: int = 5) -> int:
        """
        Obtiene el siguiente ID para un contador, con reintento en caso de conflicto.

        Si no se puede obtener el ID después del número máximo de reintentos,
        se lanza una excepción.

        :param counter_id: ID del documento contador (ej: "counter:go:1:2025:08")
        :param max_retries: Máximo número de reintentos en caso de conflicto
        :return: el próximo valor del contador (entero mayor a 0)
        :raises RuntimeError: Si falla después de max_retries intentos
        """
        await self._get_db()

        loop = asyncio.get_running_loop()

        def _get_next_id_sync():
            if not counter_id:
                raise ValueError("counter_id no puede ser vacío")

            for attemp in range(max_retries):
                try:
                    saved = self._db.get(docid=counter_id)

                    if saved:
                        counter_saved = Counter(**saved)
                        counter_saved.last_id += 1                
                    else:
                        counter_saved = Counter(id=counter_id)
                
                except Exception as error:
                    raise error
                
                try:
                    doc_id, status, doc_rev = self._db.save(doc=counter_saved.model_dump(mode="json", exclude_none=True, by_alias=True))
                    doc = dict(self._db.get(docid=doc_id))
                    counter_saved = Counter(**doc)
                    return counter_saved.last_id
                
                except Conflict:
                    continue

            raise Exception(f"No se pudo obtener el contador '{counter_id}' después de {max_retries} intentos")
        
        return await loop.run_in_executor(None, _get_next_id_sync)

# Espacio para pruebas rápidas    
# if __name__ == "__main__":
#     from datetime import datetime
#     from backend.core.database.manager import database_manager as dbm
    
#     db_name = "sgo_db"
#     now = datetime.now()
#     counter_id = f"counter:test:00:{now.year:04d}:{now.month:02d}"
#     try:
#         # db = asyncio.run(dbm.get_database(name=db_name))
#         cs = CounterService()
#         seq_id = asyncio.run(cs.get_next_id(counter_id=counter_id))
#         db = dbm.get_database(settings.DB_NAME)
#         doc = db.get(docid=counter_id)
        
#         db.delete(docid=doc.id, rev=doc.rev)
#         print(f"seq_id={seq_id}\ndoc_id={doc.id}\nrev={doc.rev}")    
#     except NotFound as error:
#         print(error)
#     # except Exception as error:
#     #     print(error)