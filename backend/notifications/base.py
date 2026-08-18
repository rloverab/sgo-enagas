import asyncio
import inspect
from pathlib import Path

from jinja2 import Environment, FileSystemLoader, TemplateNotFound

from backend.models.common.notification_audit_log_model import NotificationAuditLog
import logging

from backend.notifications.schemas import Config
from backend.notifications.email_service import send_email
# from backend.notifications.template_engine import render_template

logger = logging.getLogger(__name__)

# 📍 Ruta absoluta calculada desde este archivo (independiente de dónde inicies la app)
TEMPLATE_DIR = Path(__file__).resolve().parent.parent / "templates" / "notifications"
TEMPLATE_DIR.mkdir(parents=True, exist_ok=True)

env = Environment(loader=FileSystemLoader(str(TEMPLATE_DIR)), autoescape=True)

async def send_notification(step_handlers: dict, step_name: str, payload: dict, banner_path: str | None = None):
    handlers = step_handlers.get(step_name, [])

    for handler in handlers:
        if not handler:
            logger.warning(f"⚠️ Paso no registrado: {step_name}")
            continue

        audit_log = NotificationAuditLog(
            step_name=step_name,
            template="unknown",
            subject="unknown",
            recipients=[],
            status="pending",
            payload_sumary={"_id": payload.get("_id"), "step": step_name}
        )

        try:
            if inspect.iscoroutinefunction(handler):
                config: Config | None = await handler(payload)
            else:
                config: Config | None = handler(payload)

            if config is None:
                logger.info("Envío de correo omitido: configuración nula (comportamiento esperado)")
                return
            
            if not config.to:
                raise ValueError("No se encontró email destinatario en el payload")
            
            audit_log.template = config.template
            audit_log.subject = config.subject
            audit_log.recipients = [config.to] if isinstance(config.to, str) else config.to
            

            html = render_template(config.template, config.context)
            success = await asyncio.to_thread(
                send_email,
                to=config.to,
                cc=config.cc,
                cco=config.cco,
                subject=config.subject,
                html_content=html,
                banner_path=banner_path
            )

            audit_log.status = "sent" if success else "failed"
            if not success:
                audit_log.error="Fallo en envío SMTP o renderizado"

        except Exception as e:
            logger.error(f"❌ Fallo en notificación para {step_name}: {e}")
            logger.exception(e)            

def render_template(template_name: str, context: dict) -> str:
    try:
        template = env.get_template(f"{template_name}.html")
        return template.render(**context)
    except TemplateNotFound:
        logger.error(f"❌ Template '{template_name}.html' no encontrado en {TEMPLATE_DIR}")
        raise