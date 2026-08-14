from datetime import datetime

from fastapi import APIRouter


router = APIRouter(
    prefix="/api/server",
    tags=["Servidor"],
    responses={404: {"description": "No encontrado"}}
)

@router.get(
        path="/datetime",
        response_model=str,
        summary="Obtener la fecha y hora del servidor en formato",
        description="Devuelve la fecha y hora del servidor en formato ISO",        
)
async def get_datetime(
    # current_user: dict = Depends(get_current_user),
):
    return datetime.now().isoformat(timespec="seconds")

@router.get(
        path="/timestamp",
        response_model=float,
        summary="Obtener la marca de tiempo del servidor en formato",
        description="Devuelve la marca de tiempo del servidor"
)
async def get_timestamp(
    # current_user: dict = Depends(get_current_user),
):
    return datetime.now().timestamp()