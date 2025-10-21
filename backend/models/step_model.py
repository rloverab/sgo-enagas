from typing import Optional
from pydantic import BaseModel, Field


class Step(BaseModel):
    current: Optional[str] = Field(default=None)
    description: Optional[str] = Field(default=None)
    role: Optional[str] = Field(default=None)
    next: Optional[str] = Field(default=None)