from urllib.parse import quote
# from pycouchdb import Server
# from pycouchdb.client import Database
# from pycouchdb.exceptions import NotFound, Conflict
from couchdb3 import Server
from couchdb3.exceptions import NotFoundError as NotFound, ConflictError as Conflict
from couchdb3.database import Database

from .config import settings

class DatabaseManager:
    def __init__(self):
        self._server:Server = None
        try:
            self._connect()
        except Exception as e:
            print(str(e))

    def _connect(self):
        """Conectar a la base de datos"""
        try:
            if settings.DB_CONN_USER and settings.DB_CONN_PASSWORD and settings.DB_CONN_URL:
                # auth_url = f"http://{settings.DB_CONN_USER}:{quote(settings.DB_CONN_PASSWORD, safe="")}@{settings.DB_CONN_URL}"    
                # auth_url = f"http://{settings.DB_CONN_USER}:{settings.DB_CONN_PASSWORD}@{settings.DB_CONN_URL}"                    
                # self.server = Server(base_url=auth_url)                
                self._server = Server(
                    url=settings.DB_CONN_URL,
                    port=settings.DB_CONN_PORT,
                    user=settings.DB_CONN_USER,
                    password=settings.DB_CONN_PASSWORD
                )
                                
        except Exception as e:
            raise Exception(f"Falla al conectar a la base de datos: {str(e)}")
        
    def get_database(self, name: str) -> Database:
        """Obtener base de datos"""        
        try:
            # return self.server.database(name=name)
            return self._server.get(name=name, check=True)
        except NotFound as e:
            raise NotFound(f"Base de datos {name} no existe") from e
        
    def create_database(self, name: str) -> Database:
        """Crear base de datos"""
        try:
            return self._server.create(name=name)
        except Conflict as e:
            raise Conflict(f"Base de datos {name} ya existe") from e

# Patrón Singleton
database_manager = DatabaseManager()