from fastapi import APIRouter, BackgroundTasks
from backend.notifications.registry import dispatch_notification
from backend.notifications.handlers import ph_activity
import logging

router = APIRouter(
    prefix="/api/notify",
    tags=["Notificaciones"],
    responses={404: {"description": "No encontrado"}}    
)
logger = logging.getLogger(__name__)

@router.post("/{step_name}")
async def trigger_notificaction(step_name: str, payload: dict, bg_tasks: BackgroundTasks):
    bg_tasks.add_task(dispatch_notification, step_name, payload)
    return {"status": "accepted", "step": step_name}