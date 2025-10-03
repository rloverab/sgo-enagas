from datetime import datetime, timezone
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field

class BaseDocument(BaseModel):
    # Documento base de datos
    doc_id: Optional[str] = Field(alias='_id', default=None)
    doc_rev: Optional[str] = Field(alias='_rev', default=None)
    doc_created_at: Optional[datetime] = Field(alias='createdAt', default=None)
    doc_updated_at: Optional[datetime] = Field(alias='updatedAt', default=None)

    model_config = ConfigDict(
        populate_by_name=True
    )

    def model_post_init(self, __context):
        now = datetime.now(timezone.utc)        

        if self.doc_created_at is None:
            object.__setattr__(self, "doc_created_at", now)

        if self.doc_updated_at is None:
            object.__setattr__(self, "doc_updated_at", now)