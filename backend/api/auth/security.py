from datetime import datetime, timedelta, timezone
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
import jwt
import bcrypt

from backend.api.auth.schemas import TokenResponse, UserInDB, UserResponse
from backend.core.config import settings
from backend.core.database.exceptions import InvalidCredentials

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

def get_password_hash(password: str) -> str:
    salt = bcrypt.gensalt(rounds=12)
    hashed = bcrypt.hashpw(password.encode("utf-8"), salt)
    return hashed.decode("utf-8")

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return bcrypt.checkpw(
        plain_password.encode("utf-8"),
        hashed_password.encode("utf-8")
    )

def create_access_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire, "type": "access"})
    return jwt.encode(to_encode, settings.JWT_SECRET_KEY, algorithm=settings.JWT_ALGORITHM)

def create_refresh_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
    to_encode.update({"exp": expire, "type": "refresh"})
    return jwt.encode(to_encode, settings.JWT_SECRET_KEY, algorithm=settings.JWT_ALGORITHM)

def decode_token(token: str) -> dict:
    """Decodifica y valida el token JWT."""
    try:
        payload = jwt.decode(
            token, 
            settings.JWT_SECRET_KEY, 
            algorithms=[settings.JWT_ALGORITHM])
        
        return payload
    
    except jwt.ExpiredSignatureError as e:
        # raise HTTPException(status_code=401, detail="Token expirado")
        raise InvalidCredentials("Token expirado") from e
    except jwt.InvalidTokenError as e:
        # raise HTTPException(status_code=401, detail="Token inválido")
        raise InvalidCredentials("Token inválido") from e
    except Exception as e:
        raise InvalidCredentials("Refresh token inválido o expirado") from e

    
async def get_current_user(token: str = Depends(oauth2_scheme)) -> dict:
    """
    Dependencia para proteger endpoints.
    Extrae el token del header, lo decodifica y devuelve los datos del usuario.
    """
    payload = decode_token(token)
    
    # Validar que el payload tenga la información necesaria
    user_id = payload.get("sub") # O "user_id", según lo que guardes
    if user_id is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Credenciales no válidas",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    return payload

def get_token_response(user: UserInDB):
    token_claims = {
        "sub": user.id, 
        "docId": user.doc_id
    }
    access_token = create_access_token(token_claims)
    refresh_token = create_refresh_token({"sub": user.id})    
    user = UserResponse.model_validate(user)
    token_response = TokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        token_type="bearer",
        user=user
    )
    return token_response