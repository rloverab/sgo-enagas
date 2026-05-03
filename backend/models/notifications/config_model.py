from pydantic import BaseModel


class Config(BaseModel):
    template: str
    subject: str
    to: str | list[str]
    context: dict = {}