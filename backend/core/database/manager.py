import logging

from couchdb3 import Server,Database
from couchdb3.exceptions import NotFoundError, PreconditionFailedError
from couchdb3.database import Database
from jsmin import jsmin

from backend.core.database.exceptions import Conflict, NotFound, DatabaseConfigurationError
from backend.core.config import settings


logger = logging.getLogger(__name__)

class DatabaseManager:
    def __init__(self):
        self.server:Server | None = None
        self.db:Database | None = None
        try:
            self._connect()
            self.db = self._get_or_create_db(settings.DB_NAME)
            logger.info("Conexión exitosa al servidor CouchDB")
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

            self.server = Server(
                url=settings.DB_CONN_URL,
                port=settings.DB_CONN_PORT,
                user=settings.DB_CONN_USER,
                password=settings.DB_CONN_PASSWORD
            )
        else:
            msg = "Faltan parámetros de conexión a la base de datos"
            logger.error(msg)
            raise DatabaseConfigurationError(msg)

    def _get_or_create_db(self, name: str) -> Database:
        try:
            return self.server.get(name=name, check=True)
        except NotFoundError as e:
            return self.server.create(name=name)

    def _create_ddoc(self, design_doc: dict) -> tuple[str, bool, str]:
        db = self._get_or_create_db(name=settings.DB_NAME)

        id = design_doc.get("_id", "")

        if id:
            existing = db.get(id)

            if existing:
                design_doc["_rev"] = existing["_rev"]
            
            return db.save(design_doc)

    def create_activities_ddoc(self) -> tuple[str, bool, str]:
        design_doc = {
            "_id": "_design/activities",
            "indexes": {
                "metadata_idx": {                
                    "index": {"fields": [
                        {"name": "metadata.office", "type": "string", "direction": "desc"},
                        {"name": "metadata.type", "type": "string", "direction": "desc"},
                        {"name": "metadata.year", "type": "number", "direction": "desc"},
                        {"name": "metadata.month", "type": "number", "direction": "desc"},
                        {"name": "metadata.seq", "type": "number", "direction": "desc"}
                    ]},
                    "type": "json",
                    "language": "query"
                }                
            },
            "views": {
                "all_activities": {
                "map": jsmin("""function(doc) {
                        if (doc.metadata.office.code && doc.metadata.year && doc.metadata.month) {
                            emit(
                                [doc.metadata.office.code, doc.metadata.year, doc.metadata.month, doc.metadata.seqId],
                                {
                                    "_id": doc._id,
                                    "_rev": doc._rev,
                                    "type": doc.type,
                                    "metadata": {
                                        "office": doc.metadata.office,
                                        "type": doc.metadata.type,
                                        "year": doc.metadata.year,
                                        "month": doc.metadata.month,
                                        "seqId": doc.metadata.seqId,
                                        "descrip": doc.metadata.descrip
                                    },
                                    "logs": doc.logs,
                                    "steps": doc.steps,
                                    "executedSteps": doc.executedSteps,
                                    "status": doc.status,
                                    "currentStepId": doc.currentStepId,
                                    "createdAt": doc.createdAt,
                                    "updatedAt": doc.updatedAt
                                }
                            );
                        }
                    }""")
                },
                "by_department": {
                    "map": jsmin("""function(doc) {
                            if (doc.steps && Array.isArray(doc.steps)) {
                                let emitted = {};
                                doc.steps.forEach(obj => {
                                if (Array.isArray(obj.departments)) {
                                    obj.departments.forEach(key => {
                                    if(!emitted[key]){
                                        const value = {
                                        "_id": doc._id,
                                        "_rev": doc._rev,
                                        "type": doc.type,
                                        "metadata": {
                                            "office": doc.metadata.office,
                                            "type": doc.metadata.type,
                                            "year": doc.metadata.year,
                                            "month": doc.metadata.month,
                                            "seqId": doc.metadata.seqId,
                                            "descrip": doc.metadata.descrip
                                        },
                                        "logs": doc.logs,
                                        "steps": doc.steps,
                                        "executedSteps": doc.executedSteps,
                                        "status": doc.status,
                                        "currentStepId": doc.currentStepId,
                                        "createdAt": doc.createdAt,
                                        "updatedAt": doc.updatedAt
                                        }
                                        emitted[key] = true;
                                        emit(key, value)
                                    };
                                    });
                                }
                                });
                            }
                    }""")
                }
            },
            "updates": {
                "partial_update": jsmin("""function(doc, req) {
                    if (!doc) {
                        return [null, JSON.stringify({error: "not_found", reason: "Documento no existe"})];
                    }
        
                    try {
                        var updates = JSON.parse(req.body);
                    } catch (e) {
                        return [null, JSON.stringify({error: "bad_request", reason: "JSON inválido"})];
                    }
        
                    for (var key in updates) {
                        if (key !== "_id" && key !== "_rev") {
                        doc[key] = updates[key];
                        }
                    }
        
                    doc.updatedAt = new Date().toISOString();
                    return [doc, JSON.stringify({ok: true, updated: Object.keys(updates)})];
                }
                """)
            }
        }

        return self._create_ddoc(design_doc)

    def create_users_ddoc(self) -> tuple[str, bool, str]:
        design_doc = {
            "_id": "_design/users",
            "views": {
                # Buscar usuario por email (para login)
                "by_email": {
                    "map": jsmin("""
                    function(doc) {
                        if (doc.type === 'user' && doc.email) {
                            emit(doc.email, doc);
                        }
                    }
                    """)
                },
                # Buscar usuario por documento de identidad
                "by_id_document": {
                    "map": jsmin("""
                    function(doc) {
                        if (doc.type === 'user' && doc.docId) {
                            emit(doc.docId, doc);
                        }
                    }
                    """)
                },
                # Listar por departamento y posición
                "by_department_position": {
                    "map": jsmin("""
                    function(doc) {
                        if (doc.type === 'user' && doc.department && doc.position) {
                            emit(
                                [doc.department.name, doc.position.title],
                                {
                                    email: doc.email,
                                    name1: doc.name1,
                                    name2: doc.name2,
                                    lastName1: doc.lastName1,
                                    lastName2: doc.lastName2,
                                    department: doc.department,
                                    position: doc.position,
                                    role: doc.role
                                }
                            );
                        }
                    }
                    """)
                },
            },
            "updates": {
                "partial_update": jsmin("""function(doc, req) {
                    if (!doc) {
                        return [null, JSON.stringify({error: "not_found", reason: "Documento no existe"})];
                    }
                    
                    try {
                        var updates = JSON.parse(req.body);
                    } catch (e) {
                        return [null, JSON.stringify({error: "bad_request", reason: "JSON inválido"})];
                    }

                    for (var key in updates) {
                        if (key !== "_id" && key !== "_rev") {
                        doc[key] = updates[key];
                        }
                    }
                    
                    doc.updatedAt = new Date().toISOString();
                    return [doc, JSON.stringify({ok: true, updated: Object.keys(updates)})];
                }
                """)
            }
        }

        return self._create_ddoc(design_doc)

    def create_notifications_ddoc(self) -> tuple[str, bool, str]:
        design_doc = {
            "_id": "_design/notifications",
            "views": {
                "by_step": {
                    "map": jsmin("""
                    function(doc) { 
                        if(doc.type === 'notification_audit') emit(doc.step_name, {status: doc.status, sent_at: doc.sent_at, recipients: doc.recipients});
                    }
                    """)
                },
                "failed_deliveries": {
                    "map": jsmin("""
                    function(doc) { 
                        if(doc.type === 'notification_audit' && doc.status === 'failed') emit(doc.sent_at, {step: doc.step_name, error: doc.error, recipients: doc.recipients}); 
                    }
                    """)
                }
            },
            "updates": {
                "partial_update": jsmin("""function(doc, req) {
                    if (!doc) {
                        return [null, JSON.stringify({error: "not_found", reason: "Documento no existe"})];
                    }
                    
                    try {
                        var updates = JSON.parse(req.body);
                    } catch (e) {
                        return [null, JSON.stringify({error: "bad_request", reason: "JSON inválido"})];
                    }

                    for (var key in updates) {
                        if (key !== "_id" && key !== "_rev") {
                        doc[key] = updates[key];
                        }
                    }
                    
                    doc.updatedAt = new Date().toISOString();
                    return [doc, JSON.stringify({ok: true, updated: Object.keys(updates)})];
                }
                """)
            }
        }

        return self._create_ddoc(design_doc)

    def rebuild_database(self):
        try:
            self.server.delete(settings.DB_NAME)
        except:
            pass

        self.create_users_ddoc()
        self.create_notifications_ddoc()
        self.create_activities_ddoc()


        
    async def get_database(self, name: str) -> Database:        
        """Obtener base de datos"""
        logger.debug("Solicitando acceso a la base de datos: %s", name)

        try:
            return self.server.get(name=name, check=True)
        except NotFoundError as e:
            logger.warning("Base de datos '%s' no encontrada: %s", name, str(e))
            raise NotFound(f"Base de datos {name} no existe") from e        
        
    async def create_database(self, name: str) -> Database:        
        """Crear base de datos"""
        logger.info("Intentando crear base de datos: %s", name)

        try:
            db =  self.server.create(name=name)
            logger.info("Base de datos '%s' creada exitosamente", name)
            return db
        except PreconditionFailedError as e:
            logger.warning("Intento de crear base de datos '%s' fallido: ya existe", name)
            raise Conflict(f"Base de datos {name} ya existe") from e
        
    async def delete_database(self, name: str):
        """Elimina la base de datos"""
        logger.warning("Solicitando eliminación de base de datos: %s", name)
        try:
            self.server.delete(resource=name)
            logger.warning("Base de datos '%s' eliminada exitosamente", name)
        except NotFoundError as e:
            logger.warning("Intento de eliminar base de datos '%s' fallido: no existe", name)
            raise NotFound(f"Base de datos {name} no existe") from e
        except Exception as e:
            logger.error("Error inesperado al eliminar base de datos '%s': %s", name, str(e), exc_info=True)
            raise


# Patrón Singleton
database_manager = DatabaseManager()

# Espacio para pruebas rápidas
# if __name__ == "__main__":
#     db_name = "test"
#     try:
#         db = database_manager.create_database(db_name)
#     except Exception as error:
#         print(error)

#     try:
#         db = database_manager.get_database(db_name)
#     except Exception as error:
#         print(error)

#     try:
#         database_manager.delete_database(name=db_name)
#     except Exception as error:
#         print(error)
