from datetime import datetime, timezone
from pydantic import BaseModel, ConfigDict, Field

from backend.api.auth.schemas import UserResponse



class Log(BaseModel):
    user: UserResponse | None = Field(default=None)
    message: str | None = Field(default=None)
    # created_at: datetime | None = Field(alias='createdAt', default=None)
    created_at: datetime = Field(alias='createdAt', default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(
        populate_by_name=True
    )

    # def model_post_init(self, __context):
    #     now = datetime.now(timezone.utc)

    #     if self.created_at is None:
    #         object.__setattr__(self, "created_at", now)