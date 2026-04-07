from pydantic import Field

from backend.models.common.base_document_model import BaseDocument
from backend.models.common.log_model import Log
from backend.models.common.metadata_model import Metadata

class BaseActivity(BaseDocument):
    metadata: Metadata | None = Field(default=None)
    logs: list[Log] = Field(default=[])