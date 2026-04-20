from datetime import datetime, timezone
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field

from backend.auth.schemas import UserResponse

# from backend.models.user_model_v1 import User


class Log(BaseModel):
    user: Optional[UserResponse] = Field(default=None)
    message: Optional[str] = Field(default=None)
    created_at: Optional[datetime] = Field(alias='createdAt', default=None)

    model_config = ConfigDict(
        populate_by_name=True
    )

    def model_post_init(self, __context):
        now = datetime.now(timezone.utc)        

        if self.created_at is None:
            object.__setattr__(self, "created_at", now)