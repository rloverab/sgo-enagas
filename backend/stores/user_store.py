from datetime import date
from couchdb3.exceptions import ConflictError, NotFoundError
import json

from backend.api.auth.schemas import UserInDB, UserResponse
from backend.core.database.exceptions import InvalidCredentials, NotFound, Conflict
from backend.core.database.manager import database_manager as dbm

from backend.stores.base_store import BaseStore


class UserStore(BaseStore):
    def save_user(self, user_doc: UserInDB):
        """Guardar usuario"""        
        try:            
            # return await self.save(user_doc.model_dump(mode="json", exclude_none=True, by_alias=True))
            return dbm.db.save(
                doc=user_doc.model_dump(mode="json", exclude_none=True, by_alias=True)
            )
        except ConflictError as e:
            raise Conflict(f"Conflicto de revisión al actualizar {user_doc.id}") from e
    
    def get_user_by_email(self, email: str) -> UserInDB:
        """Obtener usuario mediante email"""
        try:
            user = dbm.db.get(email)
            return UserInDB.model_validate(user)
        except NotFoundError:
            raise InvalidCredentials(f"Usuario no encontrado")
        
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
        
        # view_rows = await self.view(
        view_result = dbm.db.view(
            ddoc="users",
            view="by_department_position",
            include_docs=False,
            **params
        )
        rows = view_result.rows

        return [UserResponse.model_validate(row.value) for row in rows]

    def register_user(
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
        _id, _, _ = self.save_user(user_doc=user_in_db)
        saved_doc = self.get_user_by_email(_id)
        
        # 3. Mapear a respuesta pública
        return UserResponse.model_validate(saved_doc.model_dump(mode="json"))

# Patrón Singleton
user_store = UserStore()