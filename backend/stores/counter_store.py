from backend.core.database.exceptions import Conflict, NotFound
from backend.stores.models.counter_model import Counter
from backend.stores.base_store import BaseStore
from backend.core.database.manager import database_manager as dbm


class CounterStore(BaseStore):
    async def get_next_id(self, counter_id:str, max_retries:int = 5) -> int:
        if not counter_id:
            raise ValueError("counter_id no puede ser vacío")

        for attemp in range(max_retries):
            try:
                saved = await self.get(counter_id)
                counter_saved = Counter.model_validate(saved)
                counter_saved.last_id += 1
            except NotFound:
                counter_saved = Counter(id=counter_id)            
            
            try:
                await self.save(counter_saved.model_dump(mode="json", exclude_none=True, by_alias=True))
                return counter_saved.last_id            
            except Conflict:
                continue

        raise Exception(f"No se pudo obtener el contador '{counter_id}' después de {max_retries} intentos")
    
# Patrón Singleton
counter_store = CounterStore()