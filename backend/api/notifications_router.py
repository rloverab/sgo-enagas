from fastapi import APIRouter, BackgroundTasks
from backend.notifications.dispatcher import send_notification
from backend.core.config import settings  # Ajusta según tu estructura real
from backend.notifications.notification_service import notification_service
import logging

router = APIRouter(
    prefix="/api/notify",
    tags=["Notificaciones"],
    responses={404: {"description": "No encontrado"}}    
)
logger = logging.getLogger(__name__)

@router.post("/{step_name}")
async def trigger_notificaction(step_name: str, payload: dict, bg_tasks: BackgroundTasks):
    # bg_tasks.add_task(send_notification, step_name, payload, SMTP_CONFIG, BANNER_PATH)
    notification_service.send_async(bg_tasks, step_name, payload)
    return {"status": "accepted", "step": step_name}