from datetime import date
import json

from backend.auth.schemas import UserInDB, UserResponse
from backend.core.database.exceptions import NotFound, Conflict

from backend.stores.base_store import BaseStore


class UserStore(BaseStore):
    async def save_user(self, user_doc: UserInDB):
        """Guardar usuario"""        
        try:            
            return await self.save(user_doc.model_dump(mode="json", exclude_none=True, by_alias=True))
        except Conflict:
            raise
    
    async def get_user_by_email(self, email: str) -> UserInDB:
        """Obtener usuario mediante email"""
        try:
            user = await self.get(email)            
            return UserInDB.model_validate(user)
        except NotFound:
            raise
        
    async def get_users(self, department: str = None, position: str = None) -> list[UserResponse]:
        """Obtener lista de usuarios"""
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
        
        view_rows = await self.view(
            ddoc="users",
            view="by_department_position",
            include_docs=False,
            **params
        )

        return [UserResponse.model_validate(view_row.value) for view_row in view_rows]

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
        """Registrar usuario"""
        try:
            # 1. Crear documento de usuario        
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

            # 2. Guardar en base de datos
            response = await self.save_user(user_doc=user_in_db)
            saved_doc = await self.get_user_by_email(response[0])

            # 3. Mapear a respuesta pública
            user_response = UserResponse.model_validate(saved_doc)

            return user_response
        except Exception:
            raise

# Patrón Singleton
user_store = UserStore()