from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List, Dict, Any
from datetime import datetime, timezone
from enum import Enum
import bcrypt
from uuid import uuid4

class UserRole(str, Enum):
    ADMIN = "admin"
    MANAGER = "manager"
    USER = "user"
    VIEWER = "viewer"

class Department(BaseModel):
    id: str
    name: str
    description: Optional[str] = None
    permissions: List[str] = []

class UserStatus(str, Enum):
    ACTIVE = "active"
    INACTIVE = "inactive"
    SUSPENDED = "suspended"

class BaseUser(BaseModel):
    id: str = Field(default_factory=lambda: f"user_{uuid4().hex}")
    username: str = Field(..., min_length=3, max_length=50)
    email: EmailStr
    first_name: str
    last_name: str
    department_id: str
    role: UserRole
    status: UserStatus = UserStatus.ACTIVE
    created_at: datetime = Field(default_factory=datetime.now(timezone.utc))
    updated_at: Optional[datetime] = None
    last_login: Optional[datetime] = None
    permissions: List[str] = []
    
    class Config:
        allow_population_by_field_name = True

class UserCreate(BaseUser):
    password: str = Field(..., min_length=8)
    
    # Excluir campos que se generan automáticamente
    class Config:
        exclude = ['id', 'created_at', 'updated_at', 'last_login']

class UserInDB(BaseUser):
    hashed_password: str
    salt: str
    
    def check_password(self, password: str) -> bool:
        return bcrypt.checkpw(password.encode('utf-8'), 
                            self.hashed_password.encode('utf-8'))
    
    def set_password(self, password: str):
        salt = bcrypt.gensalt()
        self.salt = salt.decode('utf-8')
        self.hashed_password = bcrypt.hashpw(
            password.encode('utf-8'), 
            salt
        ).decode('utf-8')

class UserResponse(BaseUser):
    # Excluir campos sensibles en la respuesta
    class Config:
        exclude = ['hashed_password', 'salt']

class UserLogin(BaseModel):
    username: str
    password: str