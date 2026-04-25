from fastapi import APIRouter, BackgroundTasks
from backend.notifications.dispatcher import send_notification
from backend.core.config import settings  # Ajusta según tu estructura real
import logging

router = APIRouter(
    prefix="/api/notify",
    tags=["Notificaciones"],
    responses={404: {"description": "No encontrado"}}    
)
logger = logging.getLogger(__name__)

SMTP_CONFIG = {
    "host": settings.EMAIL_SMTP,
    "port": settings.EMAIL_PORT,
    "sender": settings.EMAIL_ADDRESS,
    "password": settings.EMAIL_PASSWORD,
    "displayFrom": settings.EMAIL_DISPLAY_FROM,
    "tls": settings.EMAIL_USE_TLS
}
BANNER_PATH = settings.EMAIL_DEFAULT_BANNER_PATH  # o "backend/resources/banner.png"

@router.post("/{step_name}")
async def trigger_notificaction(step_name: str, payload: dict, bg_tasks: BackgroundTasks):
    bg_tasks.add_task(send_notification, step_name, payload, SMTP_CONFIG, BANNER_PATH)
    return {"status": "accepted", "step": step_name}