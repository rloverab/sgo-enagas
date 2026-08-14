
from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from backend.core.database.exceptions import InvalidCredentials, NotFound, Conflict

app = FastAPI()
origins = [
    "http://localhost:4200",
    "http://sgo.enagas.gob.ve",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers={"*"}
)

# from backend.api.forms_router import router as router_forms
from backend.api.activities.router import router as router_activities
# from backend.api.gau_procedures_router import router as router_gau_procedures
from backend.api.auth.router import router as router_auth
from backend.api.users.router import router as router_users
from backend.api.notifications.router import router as router_notifications
from backend.api.server.router import router as router_server
from backend.api.couchdb.router import router as router_couchdb

# app.include_router(router=router_forms)
app.include_router(router=router_activities)
# app.include_router(router=router_gau_procedures)
app.include_router(router=router_auth)
app.include_router(router=router_users)
app.include_router(router=router_notifications)
app.include_router(router=router_server)
app.include_router(router=router_couchdb)

@app.exception_handler(InvalidCredentials)
def not_found_handler(request: Request, error: InvalidCredentials):
    return JSONResponse(
        status_code=status.HTTP_401_UNAUTHORIZED,
        content={"detail": str(error)}
    )

@app.exception_handler(NotFound)
def not_found_handler(request: Request, error: NotFound):
    return JSONResponse(
        status_code=status.HTTP_404_NOT_FOUND,
        content={"detail": str(error)}
    )

@app.exception_handler(Conflict)
def not_found_handler(request: Request, error: Conflict):
    return JSONResponse(
        status_code=status.HTTP_409_CONFLICT,
        content={"detail": str(error)}
    )