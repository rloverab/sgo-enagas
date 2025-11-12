from core.config import settings
from core.database import database_manager as dbm, NotFound

def create_forms_database():
    DB_NAME = settings.DB_NAME_FORMS

    try:
        db = dbm.get_database(DB_NAME)
        print(f"✅ Base de datos '{DB_NAME}' ya existe.")
    except NotFound as e:
        db = dbm.server.create(DB_NAME)
        print(str(e))

    design_doc = {
        "_id": "_design/forms",
        "indexes": {
            "idx_base_form": {
                "index": {"fields": [
                    {"formOffice": "desc"},
                    {"formForm": "desc"},
                    {"formYear": "desc"}, 
                    {"formMonth": "desc"}, 
                    {"formId": "desc"}
                ]},
                "type": "json",
                "name": "idx_base_form"
            }                
        },
        "views": {
            "list_view": {
            "map": """function(doc) {
                    if (doc.formOffice && doc.formYear && doc.formMonth) {
                        emit(
                            [doc.formOffice, doc.formYear, doc.formMonth, doc.formId],
                            {
                                "_id": doc._id,
                                "_rev": doc._rev,
                                "formOffice": doc.formOffice,
                                "formForm": doc.formForm,
                                "formYear": doc.formYear,
                                "formMonth": doc.formMonth,
                                "formId": doc.formId,
                                "formDescrip": doc.formDescrip,
                                "createdAt": doc.createdAt,
                                "updatedAt": doc.updatedAt
                            }
                        );
                    }
                }"""
            }
        },
        "updates": {
            "partial_update": """function(doc, req) {
                if (!doc) {
                    return [null, "Documento no existe"]
                }
                var updates = JSON.parse(req.body);
                for (var key in updates){
                    if (key != "_id" && key != "_rev") {
                        doc[key] = updates[key]
                    }
                }
                return [doc, "Actualizado"]
            }
            """
        }
    }

    try:
        existing = db.get("_design/forms")
        design_doc["_rev"] = existing["_rev"]
        db.save(design_doc)
        print("✅ Design document '_design/forms' actualizado.")
    except NotFound:
        db.save(design_doc)
        print("✅ Design document '_design/forms' creado.")

def create_gau_procedures_database():
    DB_NAME = settings.DB_NAME_PROCEDURES

    try:
        db = dbm.get_database(DB_NAME)
        print(f"✅ Base de datos '{DB_NAME}' ya existe.")
    except NotFound as e:
        db = dbm.server.create(DB_NAME)
        print(str(e))

    design_doc = {
        "_id": "_design/procedures",
        "indexes": {
            "idx_metadata": {
                "index": {"fields": [
                    {"metadata.office": "desc"},
                    {"metadata.type": "desc"},
                    {"metadata.year": "desc"}, 
                    {"metadata.month": "desc"}, 
                    {"metadata.seq": "desc"}
                ]},
                "type": "json",
                "name": "idx_metadata"
            }                
        },
        "views": {
            "list_view": {
            "map": """function(doc) {
                    if (doc.metadata.office.code && doc.metadata.year && doc.metadata.month) {
                        emit(
                            [doc.metadata.office.code, doc.metadata.year, doc.metadata.month, doc.metadata.seqId],
                            {
                                "_id": doc._id,
                                "_rev": doc._rev,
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
                                "createdAt": doc.createdAt,
                                "updatedAt": doc.updatedAt
                            }
                        );
                    }
                }"""
            }
        },
        "updates": {
            "partial_update": """function(doc, req) {
                if (!doc) {
                    return [null, "Documento no existe"]
                }
                var updates ) JSON.parse(req.body);
                for (var key in updates){
                    if (key != "_id" && key != "_rev") {
                        doc[key] = updates[key]
                    }
                }
                return [doc, "Actualizado"]
            }
            """
        }
    }

    try:
        existing = db.get("_design/procedures")
        design_doc["_rev"] = existing["_rev"]
        db.save(design_doc)
        print("✅ Design document '_design/procedures' actualizado.")
    except NotFound:
        db.save(design_doc)
        print("✅ Design document '_design/procedures' creado.")

def create_users_database():
    DB_NAME = settings.DB_NAME_USERS

    try:
        db = dbm.get_database(DB_NAME)
        print(f"✅ Base de datos '{DB_NAME}' ya existe.")
    except NotFound as e:
        db = dbm.server.create(DB_NAME)
        print(str(e))

    # === 1. Crear design document con vistas ===
    design_doc = {
        "_id": "_design/users",
        "views": {
            # Buscar usuario por email (para login)
            "by_email": {
                "map": """
                function(doc) {
                    if (doc.type === 'user' && doc.email) {
                        emit(doc.email, {
                            _id: doc._id,
                            firstName: doc.firstName,
                            firstSurname: doc.firstSurname,
                            email: doc.email,
                            isActive: doc.isActive
                        });
                    }
                }
                """
            },
            # Buscar usuario por documento de identidad
            "by_id_document": {
                "map": """
                function(doc) {
                    if (doc.type === 'user' && doc.idDocument) {
                        emit(doc.idDocument, doc._id);
                    }
                }
                """
            },
            # Listar usuarios activos por departamento
            "active_by_department": {
                "map": """
                function(doc) {
                    if (doc.type === 'user' && doc.isActive && Array.isArray(doc.roles)) {
                        doc.roles.forEach(role => {
                            if (role.isActive && role.departmentId) {
                                emit([role.departmentId, doc._id], {
                                    name: doc.firstName + ' ' + doc.firstSurname,
                                    email: doc.email,
                                    roleId: role.roleId,
                                    assignedAt: role.assignedAt
                                });
                            }
                        });
                    }
                }
                """
            },
            # Listar roles activos (para admin)
            "roles": {
                "map": """
                function(doc) {
                    if (doc.type === 'role' && doc.isActive !== false) {
                        emit(doc._id, {
                            name: doc.name,
                            departmentId: doc.departmentId,
                            permissions: doc.permissions
                        });
                    }
                }
                """
            }
        }
    }

    try:
        existing = db.get("_design/users")
        design_doc["_rev"] = existing["_rev"]
        db.save(design_doc)
        print("✅ Design document '_design/users' actualizado.")
    except NotFound:
        db.save(design_doc)
        print("✅ Design document '_design/users' creado.")

create_forms_database()
create_gau_procedures_database()
create_users_database()