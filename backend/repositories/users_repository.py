import json
from typing import Dict, List, Optional
from pydantic import BaseModel, Field

from backend.auth.schemas import UserInDB, UserResponse
from backend.core.database.manager import database_manager as dbm
from backend.core.database.exceptions import NotFound, Conflict
from backend.core.config import settings

class UserRepository:
    def __init__(self) -> Dict:
        self._db = dbm.get_database(settings.DB_NAME)
        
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
        
    def get_users(self, department: str = None, position: str = None) -> List[UserResponse]:
        params = {}

        if department:
            startkey = [department]
            endkey = [department]

            if position:
                startkey.append(position)
                endkey.append(position)
            else:
                endkey.append({})

            params["startkey"] = json.dumps(startkey)
            params["endkey"] = json.dumps(endkey)

        view_result = self._db.view(
            ddoc="users",
            view="by-department-position",
            include_docs=False,
            **params
        )

        return [UserResponse(**row.value) for row in view_result.rows]

# Patrón Singleton
users_repository = UserRepository()