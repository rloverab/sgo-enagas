from urllib.parse import quote

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pycouchdb import Server

from backend.core.config import settings
from backend.services.counter_service import CounterService
from backend.services.form_service import FormService
from backend.repositories.base_form_repository import BaseFormRepository

# couchdb_url = settings.COUCHDB_URL
# couchdb_user = settings.COUCHDB_USER
# couchdb_password = settings.COUCHDB_PASSWORD
# base_url = f"http://{couchdb_user}:{quote(couchdb_password, safe="")}@{couchdb_url}"
# couchdb_server = Server(
#     base_url=base_url
# )
# db_form_name = settings.FORMS_DB

app = FastAPI()
# origins = [
#     "http://localhost:4200",
#     "http://sgo.enagas.gob.ve",    
# ]
origins = ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers={"*"}
)

# db_forms = couchdb_server.database(db_form_name)
# go_form_repository = BaseFormRepository(db=db_forms)
# counter_service_go = CounterService(db=db_forms)
# form_service = FormService(go_form_repository, counter_service=counter_service_go)
# app.state.db_forms = db_forms
# app.state.form_service = form_service

# form_service = FormService()

from backend.api.forms_router import router as router_forms
from backend.api.procedures_router import router as router_procedures
from backend.api.gau_procedures_router import router as router_gau_procedures

app.include_router(router=router_forms)
app.include_router(router=router_procedures)
app.include_router(router=router_gau_procedures)