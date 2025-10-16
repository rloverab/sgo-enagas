from typing import Optional
from pydantic import BaseModel, Field


class Person(BaseModel):
    first_name: Optional[str] = Field(alias="firstName", default=None)
    second_name: Optional[str] = Field(alias="secondName", default=None)
    first_last_name: Optional[str] = Field(alias="firstLastName", default=None)
    second_last_name: Optional[str] = Field(alias="secondLastName", default=None)
    id_number: Optional[str] = Field(alias="idNumber", default=None)