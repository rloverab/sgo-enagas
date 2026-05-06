
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


# couchdb_url = settings.COUCHDB_URL
# couchdb_user = settings.COUCHDB_USER
# couchdb_password = settings.COUCHDB_PASSWORD
# base_url = f"http://{couchdb_user}:{quote(couchdb_password, safe="")}@{couchdb_url}"
# couchdb_server = Server(
#     base_url=base_url
# )
# db_form_name = settings.FORMS_DB

app = FastAPI()
origins = [
    "http://localhost:4200",
    "http://sgo.enagas.gob.ve",
]
# origins = ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers={"*"}
)

from backend.api.forms_router import router as router_forms
from backend.api.activities_router import router as router_activities
# from backend.api.gau_procedures_router import router as router_gau_procedures
from backend.auth.router import router as router_auth
from backend.api.users_router import router as router_users
from backend.api.notifications_router import router as router_notifications
from backend.api.server_router import router as router_server

app.include_router(router=router_forms)
app.include_router(router=router_activities)
# app.include_router(router=router_gau_procedures)
app.include_router(router=router_auth)
app.include_router(router=router_users)
app.include_router(router=router_notifications)
app.include_router(router=router_server)
