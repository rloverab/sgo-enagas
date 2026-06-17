from pydantic import BaseModel


class Config(BaseModel):
    template: str
    subject: str
    to: str | list[str]
    cc: str | list[str] | None = None
    cco: str | list[str] | None = None
    context: dict = {}