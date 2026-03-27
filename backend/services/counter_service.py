
from backend.stores.counter_store import counter_store


class CounterService():    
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
        return await counter_store.get_next_id(counter_id, max_retries)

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