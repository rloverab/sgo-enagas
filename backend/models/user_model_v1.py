from typing import List, Optional
from pydantic import BaseModel, ConfigDict, Field

from backend.models.person_model import Person


class User(BaseModel):
    person: Optional[Person] = Field(default=None)
    email: Optional[str] = Field(default=None)
    office: Optional[str] = Field(default=None)
    role: Optional[List[str]] = Field(default=None)
    is_active: Optional[Person] = Field(alias="isActive", default=None)

    model_config = ConfigDict(
        populate_by_name=True
    )