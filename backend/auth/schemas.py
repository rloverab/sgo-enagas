from typing import Optional
from pydantic import BaseModel, ConfigDict, EmailStr

from backend.models.base_document_model import BaseDocument

# Entrada
class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class RefreshRequest(BaseModel):
    refresh_token: str

# Salida
class UserResponse(BaseDocument):
    id: set
    email: EmailStr
    name: Optional[str] = None
    role: str = "user"

    model_config = ConfigDict(
        from_attributes=True
    )

class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    user: UserResponse

class LogoutResponse(BaseModel):
    message: str = "Logged out successfully"