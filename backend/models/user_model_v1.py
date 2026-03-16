from typing import List, Optional
from pydantic import ConfigDict, EmailStr, Field

from backend.models.common.base_document_model import BaseDocument
from backend.models.person_model import Person

# from ..models.base_document_model import BaseDocument
# from ..models.person_model import Person


class User(BaseDocument):    
    person: Optional[Person] = Field(default=None)
    email: Optional[EmailStr] = Field(default=None)
    office: Optional[str] = Field(default=None)
    role: Optional[List[str]] = Field(default=None)
    is_active: Optional[Person] = Field(alias="isActive", default=None)

    model_config = ConfigDict(
        populate_by_name=True
    )

    def model_post_init(self, context):
        self.type = "user"