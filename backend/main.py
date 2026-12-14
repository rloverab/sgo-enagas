from contextlib import asynccontextmanager
from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from backend.core.config import settings
from backend.database.exceptions import InvalidCredentials, NotFound, Conflict
from backend.database.manager import database_manager as dbm

# Importar routers
from backend.api.activities.router import router as router_activities
from backend.api.auth.router import router as router_auth
from backend.api.users.router import router as router_users
from backend.api.notifications.router import router as router_notifications
from backend.api.server.router import router as router_server
from backend.api.couchdb.router import router as router_couchdb

@asynccontextmanager
async def lifespan(app: FastAPI):
    # 1. Startup: Validar configuración antes de iniciar
    settings.validate_db_config()
    
    # 2. La conexión de database_manager ya se intenta en su __init__,
    # pero ahora estamos seguros de que las variables de entorno existen.
    # Aquí podrías añadir: await database_manager.verify_connection()
    
    yield
    
    # 3. Shutdown: Limpieza de recursos si fuera necesario
    # (couchdb3 no requiere cierre explícito, pero es buen patrón)

app = FastAPI(
    lifespan=lifespan,
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    openapi_url=f"{settings.API_V1_STR}/openapi.json"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200", "http://sgo.enagas.gob.ve"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers={"*"}
)

app.include_router(router=router_activities, prefix=settings.API_V1_STR)
app.include_router(router=router_auth, prefix=settings.API_V1_STR)
app.include_router(router=router_users, prefix=settings.API_V1_STR)
app.include_router(router=router_notifications, prefix=settings.API_V1_STR)
app.include_router(router=router_server, prefix=settings.API_V1_STR)
app.include_router(router=router_couchdb, prefix=settings.API_V1_STR)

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