from datetime import date
import json
import asyncio
from typing import List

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
            
    
    async def login(self, email: str, password: str):
        """Iniciar sesión"""
        await self._get_db()
            
        loop = asyncio.get_running_loop()

        user_doc = await user_store.get_user_by_email(email)

        def _login_sync():
            try:
                pass
            except: 
                pass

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
    
    async def get_user_by_email(self, email: str) -> UserInDB:
        """Obtener usurio mediante email"""
        await self._get_db()

        loop = asyncio.get_running_loop()        

        def _get_user_by_email_sync():
            user = self._db.get(email)

            if user is None:   
                raise NotFound
            
            return UserInDB.model_validate(user)


            # try:
            #     user = self._db.get(email)
            #     print(user)
            #     return UserInDB.model_validate(user)
            # except NotFound:
            #     raise
            # except Exception as e:
            #     # print(e)
            #     raise
            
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

    async def register_user(
            self, 
            email: str,
            name_1: str,
            last_name_1: str,
            doc_id: str,
            birthdate: date,
            sex: str,
            department: str,
            position: str,            
            hashed_password: str,
            name_2: str | None = None,
            last_name_2: str | None = None,
            role: str = "user"
    ) -> UserResponse:
        try:
            # 1. Hashear constraseña
            # hashed_password = get_password_hash(register_data.password)

            # 2. Crear documento de usuario        
            user_in_db = UserInDB.create(
                email=email,
                name_1=name_1,
                name_2=name_2,
                last_name_1=last_name_1,
                last_name_2=last_name_2,
                doc_id=doc_id,
                birthdate=birthdate,
                department=department,
                position=position,
                sex=sex,
                role=role,
                password_hash=hashed_password
            )

            # 3. Guardar en base de datos
            response = await self.save_user(user_doc=user_in_db)
            saved_doc = await self.get_user_by_email(response[0])

            # 4. Mapear a respuesta pública
            user_response = UserResponse(**saved_doc)

            return user_response
        except Conflict:
            raise

# Patrón Singleton
user_store = UserStore()