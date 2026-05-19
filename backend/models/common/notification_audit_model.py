from datetime import datetime, timezone
import logging
from typing import Literal, Any

from backend.models.common.base_document_model import BaseDocument
from pydantic import EmailStr, Field

logger = logging.getLogger(__name__)

class NotificationAudit(BaseDocument):    
    step_name: str | None = Field(default=None, alias="stepName")
    template: str | None = None
    subject: str | None = None
    recipients: list[EmailStr] = Field(default_factory=list)
    status: Literal["pending","sent","failed"] = "pending"
    sent_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    attempt: int = 1
    error: str | None = None
    payload_sumary: dict[str, Any] | None = None

    def model_post_init(self, __context):
        self.type="notification_audit"

    # def __init__(self):
    #     super().__init__(type="notification_audit")

na = NotificationAudit()
print(na.model_dump_json())