from pydantic import BaseModel, Field


class Position(BaseModel):
    place: int | None = Field(default=None)
    title: str | None = Field(default=None)