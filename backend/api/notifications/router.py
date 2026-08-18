from fastapi import APIRouter, BackgroundTasks
from backend.notifications.notification_service import notification_service
from backend.notifications.gau.ph.dispatcher import send_notification
import logging

router = APIRouter(
    prefix="/api/notify",
    tags=["Notificaciones"],
    responses={404: {"description": "No encontrado"}}    
)
logger = logging.getLogger(__name__)

@router.post("/{step_name}")
async def trigger_notificaction(step_name: str, payload: dict, bg_tasks: BackgroundTasks):
    notification_service.send_async(send_notification, bg_tasks, step_name, payload)
    return {"status": "accepted", "step": step_name}