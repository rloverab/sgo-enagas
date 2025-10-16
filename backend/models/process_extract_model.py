from typing import List, Optional

from pydantic import Field
from backend.enums.status_enum import Status
from backend.models.base_document_model import BaseDocument
from backend.models.log_model import Log
from backend.models.metadata_model import Metadata
from backend.models.step_model import Step


class ProcessExtract(BaseDocument):
    metadata: Optional[Metadata] = Field(default=None)
    logs: Optional[List[Log]] = Field(default=None)
    currentStep: Optional[int] = Field(default=None)
    steps: Optional[List[Step]] = Field(default=None)
    status: Optional[Status] = Field(default=None)