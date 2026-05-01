# backend/notifications/notification_service.py
from fastapi import BackgroundTasks
from .dispatcher import send_notification
from backend.core.config import settings
import logging

logger = logging.getLogger(__name__)

class NotificationService:
    """
    Orquestador ligero para notificaciones.
    Centraliza config SMTP y encolado en BackgroundTasks.
    """
    def __init__(self, banner_path: str):
        self.banner_path = banner_path

    def send_async(
        self, 
        bg_tasks: BackgroundTasks, 
        step_name: str, 
        payload: dict
    ) -> None:
        """
        Encola el envío de notificación sin bloquear la respuesta HTTP.
        """
        bg_tasks.add_task(
            send_notification,  # ← Tu dispatcher existente
            step_name,
            payload,
            self.banner_path    # ← Se inyecta aquí
        )
        logger.debug(f"📨 Notificación encolada: {step_name}")

notification_service = NotificationService(
    banner_path=settings.EMAIL_DEFAULT_BANNER_PATH
)