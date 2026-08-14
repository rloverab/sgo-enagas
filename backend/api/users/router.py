from fastapi import APIRouter, Query

from backend.api.auth.schemas import UserResponse
from backend.stores.user_store import user_store


router = APIRouter(
    prefix="/api/users",
    tags=["Usuarios"],
    responses={404: {"description": "No encontrado"}}
)

@router.get(
        path="",        
        summary="Obtener una lista de usuarios usando la Unidad de Adscripción y sus función",
        description="Devuelve una lista de usuarios usando como filtro opcional la Unidad de Adscripción y sus función",
        response_model=list[UserResponse]
)
async def get_users(
    # current_user: dict = Depends(get_current_user), 
    department: str | None = Query(None), 
    position: str | None = Query(None)
):
    return await user_store.get_users(department=department, position=position)

@router.get("/test/decode")
async def test_decode(token: str):
    """Endpoint temporal para probar decodificación: /test/decode?token=xyz"""
    from backend.api.auth.security import decode_token
    payload = decode_token(token)
    return {"payload": payload}