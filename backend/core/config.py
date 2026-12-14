from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import Optional

class Settings(BaseSettings):
    # ✅ Forma moderna y tipada de Pydantic v2
    model_config = SettingsConfigDict(
        env_file=".env",
        case_sensitive=True,
        env_file_encoding="utf-8",
        extra="ignore"  # ✅ Ignora variables de entorno no definidas, evitando fallos
    )
    
    PROJECT_NAME: str = "Software de Gestión Operativa"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"
    
    # Database
    DB_CONN_URL: str = "localhost"
    DB_CONN_PORT: int = 5984
    DB_CONN_USER: str | None = Field(default=None)
    DB_CONN_PASSWORD: str | None = Field(default=None)
    DB_NAME: str = "sgo_db"

    # Security
    JWT_SECRET_KEY: str | None = Field(default=None)
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7

    # Email parameters
    EMAIL_DISPLAY_FROM: str | None = Field(default=None)
    EMAIL_USERNAME: str | None = Field(default=None)
    EMAIL_PASSWORD: str | None = Field(default=None)
    EMAIL_HOST: str | None = Field(default=None)
    EMAIL_PORT: int = 587
    EMAIL_USE_TLS: bool = True
    EMAIL_DEFAULT_BANNER_PATH: str = "resources/banner.png"

    # Time zone
    TIMEZONE: str = "America/Caracas"

    def validate_db_config(self) -> None:
        """Validación explícita, no a nivel de módulo."""
        if not self.DB_CONN_USER:
            raise RuntimeError("❌ Variables de entorno no cargadas. ¿Ejecutaste desde 'backend/' y existe '.env'?")

settings = Settings()