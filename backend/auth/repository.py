from typing import Dict, Optional
from pydantic import BaseModel, Field
from backend.core.database import database_manager as dbm
from backend.core.config import settings

class Test(BaseModel):
    type: Optional[str] = Field(default=None)
    email: Optional[str] = Field(default=None)


class UserRepository:
    def __init__(self) -> Dict:
        self._db = dbm.get_database(settings.DB_NAME)

    def get_user_by_email(self, email: str):
        results = self._db.query(
            name="users/by-email",
            # wrapper=Test,
            as_list=True,
            key=email
        )        
        return results[0]["value"] if results else None
    
    def save_user(self, user_doc: Dict):
        return self._db.save(user_doc)
    
    def get_user_by_id(self, user_id: str):
        return self._db.get(user_id)

# Patrón Singleton
user_repository = UserRepository()