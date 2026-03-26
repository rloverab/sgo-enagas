from fastapi import APIRouter, HTTPException, status

from backend.core.database.exceptions import NotFound, Conflict
from backend.auth.security import create_access_token, create_refresh_token, decode_token, get_password_hash, verify_password, get_token_response
from backend.auth.schemas import LoginRequest, RefreshRequest, RefreshResponse, RegisterRequest, TokenResponse, UserInDB, UserResponse
from backend.stores.user_store import user_store

router = APIRouter(prefix="/auth", tags=["Autenticación"])

@router.post("/login", response_model=TokenResponse)
async def login(login_data: LoginRequest):
    try:
        try:
            user = await user_store.get_user_by_email(login_data.email)    
            
            # Validar existencia
            if not user:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Invalid credentials",
                    headers={"WWW-Authenticate": "Bearer"}
                )
            
            # 2. Validar contraseña        
            if not verify_password(login_data.password, user.password_hash):
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Invalid credentials",
                    headers={"WWW-Authenticate": "Bearer"}
                )

            # 3. Generar tokens
            return get_token_response(user)
        except NotFound:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid credentials"
            )
        except Exception as e:
            print(e)
            raise
    except HTTPException:
        # Re-lanzar excepciones HTTP tal cual (para no envolverlas en 500)
        raise
    except Exception as e:
        # Catch-all para errores inesperados (ej. campos faltantes en user_doc)
        # print(f"❌ [LOGIN] Error inesperado: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error interno durante el login"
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

        # 2. Crear y devuelver documento de usuario
        return await user_store.register_user(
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
            role=register_data.role,
            hashed_password=hashed_password
        )    
    except Conflict:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="El correo electrónico ya está registrado."
        )
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error interno del servidor"
        )
    
@router.post("/refresh", response_model=RefreshResponse)
async def refresh_access_token(request: RefreshRequest):
    try:
        # 1. Decodificar el refresh token
        payload = decode_token(request.refresh_token)
        
        # 2. Validar que el token sea efectivamente de tipo "refresh"
        if payload.get("type") != "refresh":
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Token inválido: Se requiere un refresh token",
                headers={"WWW-Authenticate": "Bearer"}
            )
        
        # 3. Obtener el ID del usuario para verificar que aún existe/activo
        id = payload.get("sub")
        if not id:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED, 
                detail="Token sin usuario"
            )
        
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
    except HTTPException:
        raise
    except Exception as e:
        # Cualquier error de decodificación (expirado, firma inválida) cae aquí
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Refresh token inválido o expirado",
            headers={"WWW-Authenticate": "Bearer"}
        )