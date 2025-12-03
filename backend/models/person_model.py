from typing import Optional
from pydantic import BaseModel, Field


class Person(BaseModel):
    first_name: Optional[str] = Field(alias="firstName", default=None)
    second_name: Optional[str] = Field(alias="secondName", default=None)
    last_name_1: Optional[str] = Field(alias="lastName1", default=None)
    last_name_2: Optional[str] = Field(alias="lastName2", default=None)
    national_id: Optional[str] = Field(alias="nationalId", default=None)