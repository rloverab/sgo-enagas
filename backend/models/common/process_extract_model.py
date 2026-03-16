from typing import List, Optional

from pydantic import ConfigDict, Field

from backend.enums.status_enum import Status
from backend.models.common.base_document_model import BaseDocument
from backend.models.common.executed_step_model import ExecutedStep
from backend.models.common.log_model import Log
from backend.models.common.metadata_model import Metadata
from backend.models.common.step_v2_model import Step

# from ..enums.status_enum import Status
# from ..models.base_document_model import BaseDocument
# from ..models.executed_step_model import ExecutedStep
# from ..models.log_model import Log
# from ..models.metadata_model import Metadata
# from ..models.step_v2_model import Step

class ProcessExtract(BaseDocument):
    metadata: Optional[Metadata] = Field(default=None)
    logs: Optional[List[Log]] = Field(default=None)
    # next_step: Optional[Step] = Field(alias="nextStep", default=None)
    steps: Optional[List[Step]] = Field(default=None)
    executed_steps: Optional[List[ExecutedStep]] = Field(alias="executedSteps", default=None)
    status: Optional[Status] = Field(default=None)
    current_step_id: Optional[str] = Field(alias="currentStepId",default=None)

    model_config = ConfigDict(
        populate_by_name=True
    )