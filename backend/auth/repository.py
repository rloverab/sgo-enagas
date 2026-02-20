from typing import Dict, Optional
from pydantic import BaseModel, Field

from backend.auth.schemas import UserInDB
from backend.core.database.manager import database_manager as dbm
from backend.core.database.exceptions import NotFound, Conflict
from backend.core.config import settings

# from ..auth.schemas import UserInDB
# from ..core.database.manager import database_manager as dbm
# from ..core.database.exceptions import NotFound, Conflict
# from ..core.config import settings

class Test(BaseModel):
    type: Optional[str] = Field(default=None)
    email: Optional[str] = Field(default=None)


class UserRepository:
    def __init__(self) -> Dict:
        self._db = dbm.get_database(settings.DB_NAME)

    # def get_user_by_email(self, email: str):
    #     """
    #     Obtiene un usuario por email.
    #     - Si usas `_id = email`, usa `db.get(email)`.
    #     - Lanza `NotFound` si no existe.
    #     - **No retorna None** → el llamador decide cómo manejar la excepción.
    #     """
    #     docs = self._db.query(
    #         name="users/by-email",
    #         # wrapper=Test,
    #         as_list=True,
    #         key=email
    #     )        

    #     if not docs:
    #         raise NotFound(f"User with email '{email}' not found")
        
    #     return docs[0]["value"]
    
    def save_user(self, user_doc: UserInDB):
        try:
            return self._db.save(
                user_doc.model_dump(
                    mode="json", 
                    exclude_none=True, 
                    by_alias=True
                )
            )
        except Conflict:
            raise
    
    def get_user_by_email(self, email: str):
        try:
            return self._db.get(email)
        except NotFound:
            raise NotFound(f"User with email '{email}' not found")

# Patrón Singleton
user_repository = UserRepository()