from typing import List, Optional
from fastapi import APIRouter, Depends, Query

from backend.auth.schemas import UserResponse
from backend.auth.security import get_current_user
from backend.stores.user_store import user_store




router = APIRouter(
    prefix="/api/users",
    tags=["Usuarios"],
    responses={404: {"description": "No encontrado"}}
)

@router.get(
        path="",
        response_model=List[UserResponse],
        summary="Obtener una lista de usuarios usando la Unidad de Adscripción y sus función",
        description="Devuelve una lista de usuarios usando como filtro opcional la Unidad de Adscripción y sus función"
)
def get_users(
    current_user: dict = Depends(get_current_user), 
    department: Optional[str] = Query(None), 
    position: Optional[str] = Query(None)
):
    return user_store.get_users(department=department, position=position)

@router.get("/test/decode")
async def test_decode(token: str):
    """Endpoint temporal para probar decodificación: /test/decode?token=xyz"""
    from backend.auth.security import decode_token
    payload = decode_token(token)
    return {"payload": payload}