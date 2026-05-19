from pydantic import Field

from backend.models.common.base_document_model import BaseDocument


class Counter(BaseDocument):
    last_id: int = Field(alias="lastId", default=1, ge=1)