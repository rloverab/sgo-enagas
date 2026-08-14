from fastapi import APIRouter, BackgroundTasks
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
    notification_service.send_async(bg_tasks, step_name, payload)
    return {"status": "accepted", "step": step_name}