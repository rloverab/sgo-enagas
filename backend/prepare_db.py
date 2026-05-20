from asyncio import run
from backend.core.database.exceptions import NotFound
from backend.core.config import settings
from backend.core.database.manager import database_manager as dbm
from jsmin import jsmin

# def create_design_doc_users():
#     DB_NAME = settings.DB_NAME

#     try:
#         db = dbm.get_database(DB_NAME)
#         print(f"✅ Base de datos '{DB_NAME}' ya existe.")
#     except NotFound as e:
#         db = dbm.server.create(DB_NAME)
#         print(str(e))

#     design_doc = {
#         "_id": "_design/users",
#         "language": "query",
#         "indexes": {
#             "users-by-email": {
#                 "index": {
#                     "fields": [
#                         {"name": "type", "type": "string"},
#                         {"name": "email", "type": "string"}
#                     ]
#                 },
#                 "type": "json"
#             }
#         },
#     }

#     try:
#         existing = db.get("_design/users")
#         design_doc["_rev"] = existing["_rev"]
#         db.save(design_doc)
#         print("✅ Design document '_design/users' actualizado.")
#     except NotFound:
#         db.save(design_doc)
#         print("✅ Design document '_design/users' creado.")

async def create_forms_database():
    DB_NAME = settings.DB_NAME

    try:
        db = await dbm.get_database(DB_NAME)
        print(f"✅ Base de datos '{DB_NAME}' ya existe.")
    except NotFound as e:
        db = dbm._server.create(DB_NAME)
        print(str(e))

    design_doc = {
        "_id": "_design/forms",
        "language": "query",
        "indexes": {
            "base_form_idx": {
                "index": {"fields": [
                    {"formOffice": "desc"},
                    {"formForm": "desc"},
                    {"formYear": "desc"}, 
                    {"formMonth": "desc"}, 
                    {"formId": "desc"}
                ]},
                "type": "json"
            }                
        },
        "views": {
            "all_forms": {
            "map": jsmin("""function(doc) {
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
                }""")
            }
        },
        "updates": {
            "partial_update": jsmin("""function(doc, req) {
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
            """)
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

async def create_activities_ddoc():
    DB_NAME = settings.DB_NAME

    try:
        db = await dbm.get_database(DB_NAME)
        print(f"✅ Base de datos '{DB_NAME}' ya existe.")
    except NotFound as e:
        db = dbm._server.create(DB_NAME)
        print(str(e))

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

    existing = db.get("_design/activities")
        
    if existing:
        design_doc["_rev"] = existing["_rev"]
    
    result = db.save(design_doc)
    print(result)

    # try:
    #     existing = db.get("_design/activities")
    #     design_doc["_rev"] = existing["_rev"]
    #     db.save(design_doc)
    #     print("✅ Design document '_design/activities' actualizado.")
    # except NotFound:
    # # except Exception:
    #     print(design_doc["views"]["list_view"]["map"])
    #     db.save(design_doc)
    #     print("✅ Design document '_design/activities' creado.")    

async def create_users_ddoc():
    DB_NAME = settings.DB_NAME

    try:
        db = await dbm.get_database(DB_NAME)
        # print(f"✅ Base de datos '{DB_NAME}' ya existe.")
    except NotFound as e:
        db = dbm._server.create(DB_NAME)
        print(str(e))

    # === 1. Crear design document con vistas ===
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

    existing = db.get("_design/users")
        
    if existing:
        design_doc["_rev"] = existing["_rev"]
    
    result = db.save(design_doc)
    print(result)

    # try:
    #     existing = db.get("_design/users")
    #     design_doc["_rev"] = existing["_rev"]
    #     db.save(design_doc)
    #     print("✅ Design document '_design/users' actualizado.")
    # except NotFound:
    #     db.save(design_doc)
    #     print("✅ Design document '_design/users' creado.")

async def create_notifications_ddoc():
    DB_NAME = settings.DB_NAME

    try:
        db = await dbm.get_database(DB_NAME)
        # print(f"✅ Base de datos '{DB_NAME}' ya existe.")
    except NotFound as e:
        db = dbm._server.create(DB_NAME)
        print(str(e))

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

    existing = db.get("_design/notifications")
        
    if existing:
        design_doc["_rev"] = existing["_rev"]
    
    result = db.save(design_doc)
    print(result)


# def preload_departments():
#     DB_NAME = settings.DB_NAME

#     try:
#         db = dbm.get_database(DB_NAME)
#         print(f"✅ Base de datos '{DB_NAME}' ya existe.")
#     except NotFound as e:
#         db = dbm._server.create(DB_NAME)
#         print(str(e))

#     departments: List[Department] = [        
#         Department(
#             _id= "dep:p",
#             name= "Presidencia",
#             code= "P"
#         ),
#         Department(
#             _id= "dep:vp",
#             name= "Vicepresidencia",
#             code= "VP"
#         ),
#         Department(
#             _id= "dep:oal",
#             name= "Oficina de Asistencia Legal",
#             code= "OAL"
#         ),
#         Department(
#             _id= "dep:se",
#             name= "Secretaría Ejecutiva",
#             code= "SE"
#         ),
#         Department(
#             _id= "dep:oas",
#             name= "Oficina de Administración y Servicios",
#             code= "OAS"
#         ),
#         Department(
#             _id= "dep:uas",
#             name= "Unidad de Administración y Servicios",
#             code= "OAS"
#         ),
#         Department(
#             _id= "dep:uf",
#             name= "Unidad de Finanzas",
#             code= "UF"
#         ),
#         Department(
#             _id= "dep:urh",
#             name= "Unidad de Recursos Humanos",
#             code= "URH"
#         ),
#         Department(
#             _id= "dep:us",
#             name= "Unidad de Sistemas",
#             code= "US"
#         ),
#         Department(
#             _id= "dep:cpp",
#             name= "Coordinación de Planes y Presupuesto",
#             code= "CPP"
#         ),
#         Department(
#             _id= "dep:cap",
#             name= "Coordinación de Asuntos Públicos",
#             code= "CAP"
#         ),
#         Department(
#             _id= "dep:cac",
#             name= "Coordinación de Archivo Central",
#             code= "CAC"
#         ),
#         Department(
#             _id= "dep:go",
#             name= "Gerencia de Operaciones",
#             code= "GO"
#         ),
#         Department(
#             _id= "dep:ge",
#             name= "Gerencia de Economía",
#             code= "GE"
#         ),
#         Department(
#             _id= "dep:gau",
#             name= "Gerencia de Atención a Usuarios",
#             code= "GAU"
#         )
#     ]

#     for d in departments:
#         existing = db.get(docid=d.id)
        
#         if existing:
#             d.rev = existing["_rev"]                
        
#         result = db.save(doc=d.model_dump(mode="json", exclude_none=True, by_alias=True),)
#         print(result)

#     # print(docs)


# create_design_doc_users()
# create_forms_database()
# run(create_activities_ddoc())
# run(create_users_ddoc())
run(create_notifications_ddoc())
# preload_departments()