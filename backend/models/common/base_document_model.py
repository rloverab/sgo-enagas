from datetime import datetime, timezone
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field

class BaseDocument(BaseModel):
    # Documento base de datos
    id: Optional[str] = Field(alias='_id', default=None)
    rev: Optional[str] = Field(alias='_rev', default=None)
    type: Optional[str] = Field(default=None)
    created_at: Optional[datetime] = Field(alias='createdAt', default_factory=lambda: datetime.now(timezone.utc))
    updated_at: Optional[datetime] = Field(alias='updatedAt', default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(
        from_attributes=True,
        populate_by_name=True
    )   