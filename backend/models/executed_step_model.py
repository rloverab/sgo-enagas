from datetime import datetime, timezone
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field

# from backend.models.step_model import Step (old)
from backend.models.step_v2_model import Step
from backend.models.user_model_v1 import User

# from .step_v2_model import Step
# from .user_model_v1 import User


class ExecutedStep(BaseModel):
    step: Optional[Step] = Field(default=None)
    user: Optional[User] = Field(default=None)
    created_at: Optional[datetime] = Field(alias='createdAt', default=None)

    model_config = ConfigDict(
        populate_by_name=True
    )

    def model_post_init(self, __context):
        now = datetime.now(timezone.utc)        

        if self.created_at is None:
            object.__setattr__(self, "created_at", now)