import json
import asyncio
from typing import Dict, List

from backend.auth.schemas import UserInDB, UserResponse
from backend.core.database.manager import database_manager as dbm
from backend.core.database.exceptions import NotFound, Conflict
from backend.core.config import settings

class UserStore:
    def __init__(self) -> Dict:
        self._db = dbm.get_database(settings.DB_NAME)
        
    async def save_user(self, user_doc: UserInDB):
        """Guardar usuario"""
        loop = asyncio.get_running_loop()

        def _save_user_sync():
            try:
                return self._db.save(user_doc.model_dump(mode="json", exclude_none=True, by_alias=True))                
            except Conflict:
                raise

        return await loop.run_in_executor(executor=None, func=_save_user_sync)
    
    async def get_user_by_email(self, email: str):
        """Obtener usurio mediante email"""
        loop = asyncio.get_running_loop()

        def _get_user_by_email_sync():
            try:
                return self._db.get(email)
            except NotFound:
                raise NotFound(f"User with email '{email}' not found")
            
        return await loop.
        
    async def get_users(self, department: str = None, position: str = None) -> List[UserResponse]:
        loop = asyncio.get_running_loop()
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

        view_result = await loop.run_in_executor(
            executor=None,
            func=lambda: self._db.view(
                ddoc="users",
                view="by_department_position",
                include_docs=False,
                **params
            )
        )

        return [UserResponse(**row.value) for row in view_result.rows]

# Patrón Singleton
user_store = UserStore()