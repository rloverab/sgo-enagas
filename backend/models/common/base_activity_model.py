from pydantic import Field

from backend.enums.status_enum import Status
from backend.models.common.base_document_model import BaseDocument
from backend.models.common.log_model import Log
from backend.models.common.metadata_model import Metadata

class BaseActivity(BaseDocument):
    metadata: Metadata | None = Field(default=None) # Probablemente desaparezca
    logs: list[Log] = Field(default=[]) # Evaluar que tan útil es este atributo
    status: Status | None = Field(default=None)