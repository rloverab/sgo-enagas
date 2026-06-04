from datetime import datetime, timezone
from pydantic import BaseModel, ConfigDict, Field, model_validator

def _utc_now() -> datetime:
    return datetime.now(timezone.utc)

class BaseDocument(BaseModel):
    # Documento base de datos
    id: str | None = Field(alias='_id', default=None)
    rev: str | None = Field(alias='_rev', default=None)
    type: str | None = None
    created_at: datetime = Field(alias='createdAt', default_factory=_utc_now)
    updated_at: datetime = Field(alias='updatedAt', default_factory=_utc_now)

    model_config = ConfigDict(
        from_attributes=True,
        populate_by_name=True,
        validate_assignment=True
    )   

    @model_validator(mode='after')
    def force_update_at(self):
        if self.model_fields_set - {'created_at', 'updated_at'}:
            self.__dict__['update_at'] = _utc_now()
        return self
   