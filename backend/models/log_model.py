from datetime import datetime, timezone
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field


class Log(BaseModel):
    message: Optional[str] = Field(default=None)
    created_at: Optional[datetime] = Field(alias='createdAt', default=None)

    model_config = ConfigDict(
        populate_by_name=True
    )

    def model_post_init(self, __context):
        now = datetime.now(timezone.utc)        

        if self.created_at is None:
            object.__setattr__(self, "created_at", now)