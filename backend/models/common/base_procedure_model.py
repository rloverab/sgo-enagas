from typing import List, Optional

from pydantic import Field

from backend.models.common.base_document_model import BaseDocument
from backend.models.common.log_model import Log
from backend.models.common.metadata_model import Metadata

class BaseProcedure(BaseDocument):
    metadata: Optional[Metadata] = Field(default=None)
    logs: Optional[List[Log]] = Field(default=[])