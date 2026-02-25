from fastapi import APIRouter, HTTPException, status

from backend.core.database.exceptions import NotFound, Conflict
from backend.auth.security import create_access_token, create_refresh_token, get_password_hash, verify_password
from backend.auth.schemas import LoginRequest, RegisterRequest, TokenResponse, UserInDB, UserResponse
from backend.repositories.users_repository import users_repository

# from ..core.database.exceptions import NotFound, Conflict
# from ..auth.security import create_access_token, create_refresh_token, get_password_hash, verify_password
# from .schemas import LoginRequest, RegisterRequest, TokenResponse, UserInDB, UserResponse
# from .repository import user_repository

router = APIRouter(prefix="/auth", tags=["Autenticación"])

@router.post("/login", response_model=TokenResponse)
async def login(login_data: LoginRequest):
    try:
        user_doc = users_repository.get_user_by_email(login_data.email)        

        # Validar existencia
        if not user_doc:            
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid credentials",
                headers={"WWW-Authenticate": "Bearer"}
            )
        
        # 2. Validar contraseña
        if not verify_password(login_data.password, user_doc["passwordHash"]):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid credentials",
                headers={"WWW-Authenticate": "Bearer"}
            )

        # 3. Generar tokens
        token_data = {"sub": user_doc["_id"], "email": user_doc["email"]}
        access_token = create_access_token(token_data)
        refresh_token = create_refresh_token({"sub": user_doc["_id"]})
        
        # 5. Mapear usuario a esquema
        user = UserResponse(**user_doc)

        token_response = TokenResponse(
            access_token=access_token,
            refresh_token=refresh_token,
            token_type="bearer",
            user=user
        )

        # print(token_response.model_dump_json(indent=4, by_alias=True))

        return token_response
    except NotFound:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials"
        )
    
@router.post("/register", response_model=UserResponse, status_code = status.HTTP_201_CREATED)
async def register_user(register_data: RegisterRequest):
    """
    Registra un nuevo usuario.
    - El email debe ser único (se usa como _id en CouchDB).
    - La contraseña se hashea antes de guardar.
    """
    try:
        
        # 1. Hashear constraseña
        hashed_password = get_password_hash(register_data.password)

        # 2. Crear documento de usuario
        # user_in_db = UserInDB(
        #     email=register_data.email,
        #     name=register_data.name,
        #     password_hash=hashed_password
        # )
        user_in_db = UserInDB.create(
            email=register_data.email,
            name_1=register_data.name_1,
            name_2=register_data.name_2,
            last_name_1=register_data.last_name_1,
            last_name_2=register_data.last_name_2,
            doc_id=register_data.doc_id,
            birthdate=register_data.birth_date,
            department=register_data.department,
            position=register_data.position,
            sex=register_data.sex,
            password_hash=hashed_password
        )

        # 3. Guardar en base de datos
        response = users_repository.save_user(user_doc=user_in_db)
        saved_doc = users_repository.get_user_by_email(response[0])

        # 4. Mapear a respuesta pública
        user_response = UserResponse(**saved_doc)

        return user_response
    
    except Conflict:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered"
        )