# app/core/config.py
from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    PROJECT_NAME: str = "Software de Gestión Operativa"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"
    
    # Database
    # COUCHDB_URL: str = "http://localhost:5984"
    COUCHDB_URL: str = "localhost:5984"
    COUCHDB_USER: Optional[str] = None
    COUCHDB_PASSWORD: Optional[str] = None
    
    # Security
    SECRET_KEY: Optional[str] = None
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # Database names
    USERS_DB: str = "users"
    FORMS_DB: str = "forms"
    DEPARTMENTS_DB: str = "departments"
    PROCEDURES_DB: str = "procedures"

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