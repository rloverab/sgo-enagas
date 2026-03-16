from backend.models.common.base_document_model import BaseDocument
from backend.stores.base_store import BaseStore


class BaseFormStore(BaseStore):
    def save_with_id(self, doc: BaseDocument):
        if not doc.id:
            raise ValueError("El documento debe tener _id")
        return self.save(doc=doc.model_dump(mode="json"))