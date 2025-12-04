from fastapi import APIRouter

from .schemas import LoginRequest, TokenResponse
from .user_repository import user_repository

router = APIRouter(prefix="/auth", tags=["auth"])

# @router.post("/login", response_model=TokenResponse)
@router.post("/login")
# async def login(login_data: LoginRequest):
async def login():
    try:
        # print(user_repository.get_user_by_email("rloverab@gmail.com"))
        return user_repository.get_user_by_email("rloverab@gmail.com")
    except Exception as e:
        return {"error": str(e)}