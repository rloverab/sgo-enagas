import os
from urllib.parse import quote
from dotenv import load_dotenv

from pycouchdb import Server


load_dotenv()
couchdb_url = os.getenv("COUCHDB_URL")
couchdb_username = os.getenv("COUCHDB_USER")
couchdb_password = os.getenv("COUCHDB_PASSWORD")
couchdb_dbname = os.getenv("COUCHDB_GO_DBNAME")
base_url = f"http://{couchdb_username}:{quote(couchdb_password, safe="")}@{couchdb_url}"
server = Server(
    base_url=base_url
)
try:
    db_forms = server.create("sgo_forms")
except:
    db_forms = server.database("sgo_forms")

try:
    db_procedures = server.create("sgo_procedures")
except:
    db_procedures = server.database("sgo_procedures")

# client = CouchDBClient(
#     url=couchdb_url,
#     username=couchdb_username,
#     password=couchdb_password
# )

def create_forms_database():
    design = {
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
        doc = db_forms.get("_design/forms")
        design["_rev"] = doc["_rev"]
    except:   
        pass

    doc = db_forms.save(design)
    # print(doc)
    # await client.create_database(database_name=database_name)
    # await client.create_index(database_name=database_name, index_def=design)

# run(create_completed_forms_database(client=client, database_name=couchdb_dbname))

def create_gau_procedures_database():
    design = {
        "_id": "_design/procedures",
        "indexes": {
            "idx_metadata": {
                "index": {"fields": [
                    {"metadata.office": "desc"},
                    {"metadada.type": "desc"},
                    {"metadada.year": "desc"}, 
                    {"metadada.month": "desc"}, 
                    {"metadada.seq": "desc"}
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
        doc = db_procedures.get("_design/procedures")
        design["_rev"] = doc["_rev"]
    except:   
        pass

    doc = db_procedures.save(design)    
    # print(doc)

# create_forms_database()
create_gau_procedures_database()