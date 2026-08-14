from fastapi import APIRouter, status

from backend.core.database.exceptions import InvalidCredentials
from backend.api.auth.security import create_access_token, decode_token, get_password_hash, verify_password, get_token_response
from backend.api.auth.schemas import LoginRequest, RefreshRequest, RefreshResponse, RegisterRequest, TokenResponse, UserResponse
from backend.stores.user_store import user_store

router = APIRouter(prefix="/auth", tags=["Autenticación"])

@router.post(
        path="/login", 
        response_model=TokenResponse
)
async def login(login_data: LoginRequest):
    try:
        user = user_store.get_user_by_email(login_data.email)
        password_hash = user.password_hash
    except InvalidCredentials:
        password_hash = "$2b$12$8TEvzYjEp1Jpv9.rdWADzeRVpAfcfLvM3z7d7Ayf32g/vzK5DrR12"

    if not verify_password(login_data.password, password_hash):
        raise InvalidCredentials("Credenciales inválidas")

    return get_token_response(user)
    
@router.post(
    path="/register", 
    response_model=UserResponse, status_code = status.HTTP_201_CREATED,
    description="Registrar un nuevo usuario"
)
def register_user(register_data: RegisterRequest):   
    # 1. Hashear constraseña
    hashed_password = get_password_hash(register_data.password)
    
    # 2. Crear y devuelver documento de usuario
    return user_store.register_user(
        email=register_data.email,
        name_1=register_data.name_1,
        name_2=register_data.name_2,
        last_name_1=register_data.last_name_1,
        last_name_2=register_data.last_name_2,
        doc_id=register_data.doc_id,
        birthdate=register_data.birthdate,
        department=register_data.department,
        position=register_data.position,
        sex=register_data.sex,
        role=register_data.roles,
        hashed_password=hashed_password
    )
    
@router.post(
    path="/refresh", 
    response_model=RefreshResponse
)
async def refresh_access_token(request: RefreshRequest):
    # 1. Decodificar el refresh token
    payload = decode_token(request.refresh_token)
    
    # 2. Validar que el token sea efectivamente de tipo "refresh"
    if payload.get("type") != "refresh":
        raise InvalidCredentials("Token inválido: Se requiere un refresh token")
    
    # 3. Obtener el ID del usuario para verificar que aún existe/activo
    id = payload.get("sub")
    if not id:
        raise InvalidCredentials("Token sin usuario")
    
    # 4. Generar NUEVO access token con los mismos datos (menos la expiración)
    new_token_data = {
        "sub": id,
        # "docId": payload.get("docId"), # Si lo guardaste en el refresh
    }
    
    new_access_token = create_access_token(data=new_token_data)
    
    return RefreshResponse(
        access_token=new_access_token,
        token_type="bearer"
    )