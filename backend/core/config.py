from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    PROJECT_NAME: str = "Software de Gestión Operativa"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"
    
    # Database
    DB_CONN_URL: str = "localhost"
    DB_CONN_PORT: int = 5984
    DB_CONN_USER: str | None
    DB_CONN_PASSWORD: str | None
    
    # Database names
    DB_NAME: str = "sgo_db"

    # Security
    JWT_SECRET_KEY: str | None
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7

    # Email parameters
    EMAIL_DISPLAY_FROM: str | None
    EMAIL_USERNAME: str | None
    EMAIL_PASSWORD: str | None
    EMAIL_HOST: str | None
    EMAIL_PORT: int = 587
    EMAIL_USE_TLS: bool = True
    EMAIL_DEFAULT_BANNER_PATH: str = "resources/banner.png"

    # Time zone
    FALLBACK_TIMEZONE: str = "America/Caracas"

    model_config = {
        "env_file": ".env",
        "case_sensitive": True,
        "env_file_encoding": "utf-8"
    }    

settings = Settings()
if not settings.DB_CONN_USER:
    raise RuntimeError("❌ Variables de entorno no cargadas. ¿Ejecutaste desde 'backend/' y existe '.env'?")