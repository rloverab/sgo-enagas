from pydantic import BaseModel, Field


class Department(BaseModel):    
    id: str | None = Field(default=None)
    acronym: str | None = Field(default=None)
    name: str | None = Field(default=None)