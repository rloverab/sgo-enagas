from pydantic import BaseModel


class UpdateResponse(BaseModel):
    _id: str
    _rev: str
    status: bool
    message: str = "Actividad actualizada correctamente"