from datetime import datetime, timezone
from pydantic import BaseModel, ConfigDict, Field

class BaseDocument(BaseModel):
    # Documento base de datos
    id: str | None = Field(alias='_id', default=None)
    rev: str | None = Field(alias='_rev', default=None)
    type: str | None = Field(default=None)
    created_at: datetime | None = Field(alias='createdAt', default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime | None = Field(alias='updatedAt', default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(
        from_attributes=True,
        populate_by_name=True
    )   