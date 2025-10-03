from typing import Dict
from backend.models.base_document_model import BaseDocument
from backend.repositories.base_repository import BaseRepository


class BaseFormRepository(BaseRepository):
    def save_with_id(self, doc: BaseDocument):
        if not doc.doc_id:
            raise ValueError("El documento debe tener _id")
        return self.save(doc=doc.model_dump(mode="json"))