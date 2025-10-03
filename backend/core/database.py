
from urllib.parse import quote
from pycouchdb import Server
from pycouchdb.client import Database
from pycouchdb.exceptions import NotFound

from backend.core.config import settings

class DatabaseManager:
    def __init__(self):
        self.server:Server = None
        self._connect()

    def _connect(self):
        """Conectar a la base de datos"""
        try:      
            
            if settings.COUCHDB_USER and settings.COUCHDB_PASSWORD and settings.COUCHDB_URL:
                auth_url = f"http://{settings.COUCHDB_USER}:{quote(settings.COUCHDB_PASSWORD, safe="")}@{settings.COUCHDB_URL}"                
                self.server = Server(base_url=auth_url)
        except Exception as e:
            raise Exception(f"Falla al conectar a la base de datos: {str(e)}")
        
    def get_database(self, db_name: str) -> Database:
        """Obtener base de datos"""        
        try:
            return self.server.database(name=db_name)
        except NotFound:
            raise Exception(f"La base de datos {db_name} no existe")
        
database_manager = DatabaseManager()