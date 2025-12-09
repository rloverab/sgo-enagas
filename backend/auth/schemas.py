from typing import Optional
from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator

from backend.models.base_document_model import BaseDocument


# Entrada
class LoginRequest(BaseModel):
    email: EmailStr = Field(..., description="Email único del usuario")
    password: str = Field(..., min_length=8, description="Contraseña en texto plano")

    @field_validator("email")
    @classmethod
    def normalize_email(cls, v: str) -> str:
        return v.lower().strip()

class RefreshRequest(BaseModel):
    refresh_token: str

class RegisterRequest(BaseModel):
    email: EmailStr = Field(..., description="Email único del usuario")
    password: str = Field(..., min_length=8, description="Contraseña en texto plano (se hashea en backend)")
    name: str = Field(..., min_length=1, max_length=100)
    role: str = "user"

    @field_validator("email")
    @classmethod
    def normalize_email(cls, v: str) -> str:
        return v.lower().strip()

    @field_validator("password")
    @classmethod
    def validate_password(cls, v: str) -> str:
        if len(v) < 6:
            raise ValueError("Password must be at least 6 characters")
        # Puedes añadir más reglas (mayúsculas, números, etc.)
        return v
    
class UserInDB(BaseDocument):    
    # Campos de dominio
    email: EmailStr
    name: str
    password_hash: str = Field(..., alias="passwordHash")
    role: str = "user"
    type: str = "user"    

    model_config = ConfigDict(
        extra="forbid"
    )

    @classmethod
    def create(cls, *, email: str, name: str, password_hash: str):
        return cls(
            id=email,
            email=email,
            name=name,
            password_hash=password_hash
        )


# Salida
class UserResponse(BaseModel):
    # id: str = Field(alias="_id")
    email: EmailStr
    name: Optional[str] = None
    role: str = "user"

    model_config = ConfigDict(
        from_attributes=True,
        populate_by_name=True
    )

class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    user: UserResponse

class LogoutResponse(BaseModel):
    message: str = "Logged out successfully"