from backend.models.procedures.gau_ph_model import GauPHProcedure
from backend.repositories.base_repository import BaseRepository


class ProceduresRepository(BaseRepository):
    def create_sequential_gau_ph(self, gau_ph: GauPHProcedure):
        return self.save(
            gau_ph.model_dump(
                mode="json", 
                by_alias=True, 
                exclude_none=True
            )
        )
