from backend.core.database import Database, NotFound, Conflict
from backend.models.counter_model import Counter

class CounterService():
    def __init__(self, db:Database):
        self._db = db                

    def get_next_id(self, counter_id:str, max_retries: int = 5) -> int:
        """
        Obtiene el siguiente ID para un contador, con reintento en caso de conflicto.

        Si no se puede obtener el ID después del número máximo de reintentos,
        se lanza una excepción.

        :param counter_id: ID del documento contador (ej: "counter:go:1:2025:08")
        :param max_retries: Máximo número de reintentos en caso de conflicto
        :return: el próximo valor del contador (entero mayor a 0)
        :raises RuntimeError: Si falla después de max_retries intentos
        """
        if not counter_id:
            raise ValueError("counter_id no puede ser vacío")

        for attemp in range(max_retries):
            try:
                # saved = self._db.get(doc_id=counter_id)
                saved = dict(self._db.get(docid=counter_id))
                print(saved)
                if saved:
                    counter_saved = Counter(**saved)
                    counter_saved.last_id += 1
            
            except NotFound:
                counter_saved = Counter(id=counter_id)
            
            try:
                doc_id, status, doc_rev = self._db.save(doc=counter_saved.model_dump(mode="json", exclude_none=True, by_alias=True))
                doc = dict(self._db.get(docid=doc_id))
                counter_saved = Counter(**doc)
                return counter_saved.last_id
            
            except Conflict:
                continue

        raise Exception(f"No se pudo obtener el contador '{counter_id}' después de {max_retries} intentos")