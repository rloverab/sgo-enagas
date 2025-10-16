from typing import Optional
from pydantic import BaseModel, Field


class Type(BaseModel):
    code: Optional[str] = Field(default=None)
    detail: Optional[str] = Field(default=None)