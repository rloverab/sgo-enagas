import asyncio
import logging

from couchdb3 import Server as _Server
from couchdb3.exceptions import NotFoundError as _NotFoundError, PreconditionFailedError as _PreconditionFailedError
from couchdb3.database import Database

from backend.core.database.exceptions import Conflict, NotFound, DatabaseConfigurationError
from backend.core.config import settings


logger = logging.getLogger(__name__)

class DatabaseManager:
    def __init__(self):
        self._server:_Server = None
        try:
            self._connect()
            logging.info("Conexión exitosa al servidor CouchDB")
        except Exception as e:
            logger.critical("Fallo fatal al conectar con CouchDB: %s", str(e), exc_info=True)
            raise

    def _connect(self):
        """Conectar a la base de datos"""
        if settings.DB_CONN_USER and settings.DB_CONN_PASSWORD and settings.DB_CONN_URL:
            logger.debug(
                "Intentando conexión a %s:%s con usuario %s",
                settings.DB_CONN_URL, settings.DB_CONN_PORT, settings.DB_CONN_USER
            )

            self._server = _Server(
                url=settings.DB_CONN_URL,
                port=settings.DB_CONN_PORT,
                user=settings.DB_CONN_USER,
                password=settings.DB_CONN_PASSWORD
            )
        else:
            msg = "Faltan parámetros de conexión a la base de datos"
            logger.error(msg)
            raise DatabaseConfigurationError(msg)
        
    async def get_database(self, name: str) -> Database:        
        """Obtener base de datos"""
        logger.debug("Solicitando acceso a la base de datos: %s", name)
        loop = asyncio.get_event_loop()

        def _get_db_sync():
            try:
                return self._server.get(name=name, check=True)
            except _NotFoundError as e:
                logger.warning("Base de datos '%s' no encontrada: %s", name, str(e))
                raise NotFound(f"Base de datos {name} no existe") from e
            
        return await loop.run_in_executor(executor=None, func=_get_db_sync)
        
    async def create_database(self, name: str) -> Database:        
        """Crear base de datos"""
        logger.info("Intentando crear base de datos: %s", name)
        loop = asyncio.get_running_loop()

        def _create_db_sync():
            try:
                db =  self._server.create(name=name)
                logger.info("Base de datos '%s' creada exitosamente", name)
                return db
            except _PreconditionFailedError as e:
                logger.warning("Intento de crear base de datos '%s' fallido: ya existe", name)
                raise Conflict(f"Base de datos {name} ya existe") from e
            
        return await loop.run_in_executor(executor=None, func=_create_db_sync)
        
    async def delete_database(self, name: str):
        """Elimina la base de datos"""
        logger.warning("Solicitando eliminación de base de datos: %s", name)
        loop = asyncio.get_running_loop()

        def _delete_db_sync():
            try:
                self._server.delete(resource=name)
                logger.warning("Base de datos '%s' eliminada exitosamente", name)
            except _NotFoundError as e:
                logger.warning("Intento de eliminar base de datos '%s' fallido: no existe", name)
                raise NotFound(f"Base de datos {name} no existe") from e
            except Exception as e:
                logger.error("Error inesperado al eliminar base de datos '%s': %s", name, str(e), exc_info=True)
                raise

        return await loop.run_in_executor(executor=None, func=_delete_db_sync)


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
