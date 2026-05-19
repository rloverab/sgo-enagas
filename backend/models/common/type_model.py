from pydantic import BaseModel, Field


class Type(BaseModel):
    code: str | None = Field(default=None)
    detail: str | None = Field(default=None)