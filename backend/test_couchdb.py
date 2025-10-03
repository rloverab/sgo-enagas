import os

from dotenv import load_dotenv
from pycouchdb import Server
from urllib.parse import quote

from models.base_form_model import BaseForm
from repositories.base_form_repository import BaseFormRepository
from services.form_service import FormService
from services.counter_service import CounterService

load_dotenv()
couchdb_url = os.getenv("COUCHDB_URL")
couchdb_username = os.getenv("COUCHDB_ADMIN")
couchdb_password = os.getenv("COUCHDB_PASSWORD")
base_url=f"http://{couchdb_username}:{quote(couchdb_password,safe="")}@{couchdb_url}"
# print(base_url)
server = Server(base_url=base_url)
try: 
    db_go = server.database("sgo_go")    
except:
    db_go = server.create("sgo_go")
    index_def = {
        "_id":"_design/idx_base_form",
        "index": {            
            "fields": [
            {"docOffice": "desc"},
            {"docForm": "desc"},
            {"docYear": "desc"}, 
            {"docMonth": "desc"}, 
            {"docId": "desc"}
        ]},
        "name": "idx_base_form"
    }
    db_go.save(index_def)
go_form_repository = BaseFormRepository(db=db_go)
counter_service = CounterService(db=db_go)
form_service = FormService(go_form_repository, counter_service=counter_service)
recibido =  go_form_repository.get(doc_id="go-form-01-2025-08-003")
print(recibido)
objeto = BaseForm(**recibido)
print(objeto.model_dump(mode="json", by_alias=True))
# form = GoForm01(formOffice="go", formForm=1)
# print()
# for i in range(10):
#     try:
#         form_service.create_sequential_form(form=form)
#     except Exception as e:        
#         print(f"\r{e}", end="")
