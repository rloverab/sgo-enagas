from typing import List
from fastapi import APIRouter

from backend.auth.schemas import UserResponse


router = APIRouter(
    prefix="/api/views",
    tags=["Vistas"],
    responses={404: {"description": "No encontrado"}}
)

@router.get(
        path="/{doc_id}",
        response_model=List[UserResponse],
        summary="Obtener un formulario mediante su ID",
        description="Devuelve las respuestas de un formulario determinado"
)
async def get_users():
    pass