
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