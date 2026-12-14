
# from backend.models.gau.ph_activity_model import PhActivity
from backend.data.repositories.activities.gau.ph.schemas import PhActivity
from backend.data.repositories.activities.store import store as activity_store

class Store:
    def create_gau_ph_activity(self, activity: PhActivity):
        payload = activity.model_dump(
            mode="json", 
            by_alias=True, 
            exclude_none=True, 
            exclude=["rev"]
        )
        created_activity = activity_store.create_activity(payload)
        return PhActivity.model_validate(created_activity)

store = Store()