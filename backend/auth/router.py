from fastapi import APIRouter

from .schemas import LoginRequest, TokenResponse
from backend.core.database import database_manager as dbm
from backend.core.config import settings

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/login", response_model=TokenResponse)
async def login(login_data: LoginRequest):
    try:
        db = dbm.get_database(settings.DB_NAME_PROCEDURES)
        db.get()
    except:
        pass