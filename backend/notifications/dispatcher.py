# backend/notifications/dispatcher.py
import asyncio
import inspect

from backend.models.common.notification_audit_log_model import NotificationAuditLog
from backend.notifications.models.config_model import Config
from backend.notifications.builders.gau_ph_builder import GauPhBuilder

from .template_engine import render_template
from .email_service import send_email
import logging

logger = logging.getLogger(__name__)

STEP_HANDLERS = {
    "GAU_PH_REGISTRO_SOLICITUD": [ # Envía correos cuando se genera una nueva solicitud
        GauPhBuilder.build_gerente_registro_solicitud,
        GauPhBuilder.build_solicitante_registro_solicitud
    ],
    "GAU_PH_REGISTRO_SOLICITUD_RECORDATORIO": [ # Envía recordatorios por correos por una nueva solicitud sin atender
        GauPhBuilder.build_gerente_registro_solicitud
    ],
    "GAU_PH_EVALUACION_SOLICITUD": [ 
        GauPhBuilder.build_evalucion_solicitud,
        GauPhBuilder.build_supervisor_gau_aprobacion,
    ],
    "GAU_PH_DESIGNACION_PRINCIPAL": [ # Enviar notificacion de asignación de técnicos a todos los involucrados hasta el momento
        GauPhBuilder.build_designacion_principal
    ],
    "GAU_PH_DESIGNACION_OPERACIONES": [
        GauPhBuilder.build_designacion_operaciones
    ],
    "GAU_PH_EVALUACION_COMPLEJIDAD": [
        GauPhBuilder.build_evaluacion_complejidad
    ],
    "GAU_PH_CONTACTO_SOLICITANTE": [
        GauPhBuilder.build_gau_ph_contacto_solicitante
    ]

}

async def send_notification(step_name: str, payload: dict, banner_path: str | None = None):
    handlers = STEP_HANDLERS.get(step_name, [])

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
            # logger.exception(e)