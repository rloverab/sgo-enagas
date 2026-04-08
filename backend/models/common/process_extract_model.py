from pydantic import ConfigDict, Field

from backend.enums.status_enum import Status
from backend.models.common.base_document_model import BaseDocument
from backend.models.common.executed_step_model import ExecutedStep
from backend.models.common.log_model import Log
from backend.models.common.metadata_model import Metadata
from backend.models.common.step_v2_model import Step

class ProcessExtract(BaseDocument):
    metadata: Metadata | None = Field(default=None)
    logs: list[Log] = Field(default_factory=list)
    steps: list[Step] = Field(default_factory=list)
    executed_steps: list[ExecutedStep] = Field(alias="executedSteps", default_factory=list)
    status: Status | None = Field(default=None)
    current_step_id: str | None = Field(alias="currentStepId",default=None)

    model_config = ConfigDict(
        populate_by_name=True
    )