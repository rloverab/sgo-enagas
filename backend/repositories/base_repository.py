# from pycouchdb.client import Database
from backend.core.database.manager import Database

# from ..core.database.manager import Database

class BaseRepository:  # CRUD común
    def __init__(self, db:Database):
        self._db = db

    def save(self, doc):
        return self._db.save(doc)
    
    def get(self, doc_id: str):
        return self._db.get(doc_id)
    
    def update(self, doc):
        return self._db.save(doc)
    
    def delete(self, doc_id):
        self._db.delete(self.get(doc_id))