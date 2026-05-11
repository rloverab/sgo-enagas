from datetime import date
from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator

from backend.models.common.base_document_model import BaseDocument
from backend.models.common.position_model import Position
from backend.models.common.department_model import Department

# from models.base_document_model import BaseDocument

# from ..models.base_document_model import BaseDocument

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
    name_1: str = Field(..., alias="name1", min_length=1, max_length=50)
    name_2: str | None = Field(default=None, alias="name2", min_length=1, max_length=50)
    last_name_1: str = Field(..., alias="lastName1", min_length=1, max_length=50)
    last_name_2: str | None = Field(default=None, alias="lastName2", min_length=1, max_length=50)
    doc_id: str = Field(..., alias="docId", description="Documento de identidad")
    birthdate: date = Field(..., alias="birthDate", description="Fecha de nacimiento")
    sex: str = Field(..., description="Sexo")
    # department: str = Field(..., description="Unidad de adscripción")
    department: Department = Field(..., description="Unidad de adscripción")
    # position: str = Field(..., description="Posición dentro de la unidad")
    position: Position = Field(..., description="Posición dentro de la unidad")
    roles: list[str] = "[user]"

    model_config = ConfigDict(
        from_attributes=True,
        populate_by_name=True
    )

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
    name_1: str = Field(..., alias="name1")
    name_2: str | None = Field(default=None, alias="name2")
    last_name_1: str = Field(..., alias="lastName1")
    last_name_2: str | None = Field(default=None, alias="lastName2")
    doc_id: str = Field(..., alias="docId")
    birthdate: date
    sex: str
    # department: str
    department: Department
    # position: str
    position: Position
    password_hash: str = Field(..., alias="passwordHash")
    roles: list[str] = ["user"]
    role: str | None = "user"
    type: str = "user"    

    model_config = ConfigDict(
        extra="forbid"
    )

    @classmethod
    def create(cls, *, email: str, name_1: str, name_2: str, last_name_1: str, last_name_2: str, doc_id: str, birthdate: date, sex: str, department: Department, position: Position, password_hash: str, role: str = "user"):
        return cls(
            id=email,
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
            password_hash=password_hash            
        )


# Salida
class UserResponse(BaseModel):
    # id: str = Field(alias="_id")    
    email: EmailStr
    name_1: str | None = Field(default=None, alias="name1")
    name_2: str | None = Field(default=None, alias="name2")
    last_name_1: str | None = Field(default=None, alias="lastName1")
    last_name_2: str | None = Field(default=None, alias="lastName2")
    # department: str | None = None
    department: Department | None = None
    # position: str | None = None
    position: Position | None = None
    roles: list[str] = ["user"]
    
    model_config = ConfigDict(
        from_attributes=True,
        populate_by_name=True,
        # extra="ignore"
    )

    

class TokenResponse(BaseModel):
    access_token: str = Field(..., alias="accessToken")
    refresh_token: str = Field(..., alias="refreshToken")
    token_type: str = Field(default="bearer", alias="tokenType")
    user: UserResponse

    model_config = ConfigDict(
        from_attributes=True,
        populate_by_name=True
    )

class LogoutResponse(BaseModel):
    message: str = "Logged out successfully"

# Esquema para la petición de refresh
class RefreshRequest(BaseModel):
    refresh_token: str

# Esquema para la respuesta (solo necesitamos el nuevo access token)
class RefreshResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"