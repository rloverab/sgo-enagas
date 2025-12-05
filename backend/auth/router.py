from fastapi import APIRouter, HTTPException, status

from backend.auth.security import create_access_token, create_refresh_token, verify_password

from .schemas import LoginRequest, TokenResponse, UserResponse
from .repository import user_repository

router = APIRouter(prefix="/auth", tags=["Autenticación"])

@router.post("/login", response_model=TokenResponse)
async def login(login_data: LoginRequest):
    try:
        # 1. Buscar usuario por email
        user_doc = user_repository.get_user_by_email(login_data.email)

        if not user_doc:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid credentials",
                headers={"WWW-Authenticate": "Bearer"}
            )
        
        # 2. Verificar costraseña
        if not verify_password(login_data.password, user_doc.get("password_hash", "")):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid credentials",
                headers={"WWW-Authenticate": "Bearer"}
            )
        
        # 3. Preparar datos para token
        token_data = {
            "sub": user_doc["_id"],
            "email": user_doc["email"]
        }

        # 4. Generar tokens
        access_token = create_access_token(token_data)
        refresh_token = create_refresh_token({"sub": user_doc["_id"]})

        # 5. MApear usuario a esquema
        user = UserResponse(
            id=user_doc["_id"],
            email=user_doc["email"],
            name=user_doc.get("name"),
            role=user_doc.get("role","user")
        )

        return TokenResponse(
            access_token=access_token,
            refresh_token=refresh_token,
            user=user
        )    
    except Exception as e:
        return {"error": str(e)}