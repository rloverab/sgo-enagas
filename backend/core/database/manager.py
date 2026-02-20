from couchdb3 import Server as _Server
from couchdb3.exceptions import NotFoundError as _NotFoundError, PreconditionFailedError as _PreconditionFailedError
from couchdb3.database import Database

from backend.core.database.exceptions import Conflict, NotFound, DatabaseConfigurationError
from backend.core.config import settings

# from .exceptions import Conflict, NotFound, DatabaseConfigurationError


# from ..config import settings

class DatabaseManager:
    def __init__(self):
        self._server:_Server = None
        try:
            self._connect()
        except Exception as e:
            print(str(e))

    def _connect(self):
        """Conectar a la base de datos"""
        if settings.DB_CONN_USER and settings.DB_CONN_PASSWORD and settings.DB_CONN_URL:
            self._server = _Server(
                url=settings.DB_CONN_URL,
                port=settings.DB_CONN_PORT,
                user=settings.DB_CONN_USER,
                password=settings.DB_CONN_PASSWORD
            )
        else:
            raise DatabaseConfigurationError("Faltan parámetros de conexión a la base de datos")
        
    def get_database(self, name: str) -> Database:
        """Obtener base de datos"""        
        try:
            return self._server.get(name=name, check=True)
        except _NotFoundError as e:
            raise NotFound(f"Base de datos {name} no existe") from e
        
    def create_database(self, name: str) -> Database:
        """Crear base de datos"""
        try:
            return self._server.create(name=name)
        except _PreconditionFailedError as e:
            raise Conflict(f"Base de datos {name} ya existe") from e
        
    def delete_database(self, name: str):
        """Elimina la base de datos"""
        try:
            self._server.delete(resource=name)
        except _NotFoundError as e:
            raise NotFound(f"Base de datos {name} no existe") from e


# Patrón Singleton
database_manager = DatabaseManager()

# Espacio para pruebas rápidas
if __name__ == "__main__":
    db_name = "test"
    try:
        db = database_manager.create_database(db_name)
    except Exception as error:
        print(error)

    try:
        db = database_manager.get_database(db_name)
    except Exception as error:
        print(error)

    try:
        database_manager.delete_database(name=db_name)
    except Exception as error:
        print(error)
