from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    PROJECT_NAME: str = "Software de Gestión Operativa"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"
    
    # Database
    DB_CONN_URL: str = "localhost:5984"
    DB_CONN_USER: Optional[str] = None
    DB_CONN_PASSWORD: Optional[str] = None
    
    # Database names
    DB_NAME_USERS: str = "users"
    DB_NAME_FORMS: str = "forms"
    DB_NAME_DEPARTMENTS: str = "departments"
    DB_NAME_PROCEDURES: str = "procedures"
    DB_NAME: str = "sgo_db"

    # Security
    JWT_SECRET_KEY: Optional[str] = None
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7
    
    

    #Email parameters
    EMAIL_ADDRESS: Optional[str] = None
    EMAIL_PASSWORD: Optional[str] = None
    EMAIL_SMTP: Optional[str] = None
    EMAIL_PORT: Optional[int] = None

    model_config = {
        "env_file": ".env",
        "case_sensitive": True,
        "env_file_encoding": "utf-8"
    }    

settings = Settings()
if not settings.DB_CONN_USER:
    raise RuntimeError("❌ Variables de entorno no cargadas. ¿Ejecutaste desde 'backend/' y existe '.env'?")