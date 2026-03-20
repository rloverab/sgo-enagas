import json
import asyncio
from typing import Dict, List

from backend.auth.schemas import UserInDB, UserResponse
from backend.core.database.manager import database_manager as dbm
from backend.core.database.exceptions import NotFound, Conflict
from backend.core.config import settings

class UserStore:
    def __init__(self):
        # self._db = dbm.get_database(settings.DB_NAME)
        self._db = None

    async def _get_db(self):
        """Helper para obtener la DB solo si es necesario"""
        if self._db is None:
            self._db = await dbm.get_database(settings.DB_NAME)
        return self._db
            
    async def save_user(self, user_doc: UserInDB):
        """Guardar usuario"""
        await self._get_db()

        loop = asyncio.get_running_loop()

        def _save_user_sync():
            try:
                return self._db.save(user_doc.model_dump(mode="json", exclude_none=True, by_alias=True))                
            except Conflict:
                raise

        return await loop.run_in_executor(executor=None, func=_save_user_sync)
    
    async def get_user_by_email(self, email: str):
        """Obtener usurio mediante email"""
        await self._get_db()

        loop = asyncio.get_running_loop()        

        def _get_user_by_email_sync():
            try:
                return self._db.get(email)
            except NotFound:
                raise NotFound(f"User with email '{email}' not found")
            
        return await loop.run_in_executor(None, _get_user_by_email_sync)
        
    async def get_users(self, department: str = None, position: str = None) -> List[UserResponse]:
        await self._get_db()

        loop = asyncio.get_running_loop()
        params = {}

        

        def _get_users_sync():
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
                view="by_department_position",
                include_docs=False,
                **params
            )

            return [UserResponse(**row.value) for row in view_result.rows]
        
        return await loop.run_in_executor(None, _get_users_sync)

# Patrón Singleton
user_store = UserStore()