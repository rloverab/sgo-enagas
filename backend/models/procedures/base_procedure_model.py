from typing import List, Optional

from pydantic import ConfigDict, Field

from backend.models.base_document_model import BaseDocument
from backend.models.log_model import Log
from backend.models.metadata_model import Metadata



class BaseProcedure(BaseDocument):
    metadata: Optional[Metadata] = Field(default=None)
    logs: Optional[List[Log]] = Field(default=[])