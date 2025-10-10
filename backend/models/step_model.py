from typing import Optional
from pydantic import BaseModel, Field


class Step(BaseModel):
    current_step: Optional[int] = Field(alias="currentStep", default=None)
    description: Optional[str] = Field(default=None)
    role: Optional[str] = Field(default=None)
    next_step: Optional[int] = Field(alias="nextStep", default=None)