from pydantic import BaseModel


class ItemModel(BaseModel):
    key: str | None = None
    label: str | None = None
    value: bool | int | float | list | None = None