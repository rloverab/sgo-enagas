from typing import Optional
from pydantic import BaseModel, Field


class Step(BaseModel):
    current: Optional[str] = Field(default=None, description="Identificador del paso actual")
    description: Optional[str] = Field(default=None, description="Descripción del paso")
    role: Optional[str] = Field(default=None, description="Desfine quien ejecuta el paso según su rol")
    next: Optional[str] = Field(default=None, description="Identificador del paso siguiente")