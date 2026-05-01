# backend/notifications/dispatcher.py
from pydantic import BaseModel
from datetime import datetime

from backend.models.gau.ph_activity_model import Solicitud

from .template_engine import render_template
from .email_service import send_email
import logging

logger = logging.getLogger(__name__)

class Config(BaseModel):
    template: str
    subject: str
    to: str | list[str]
    context: dict = {}

# 🔹 Funciones que preparan los datos para cada paso (100% explícitas)
def _build_registro_solicitud(data: dict) -> Config:
    id_solicitud: str = data.get("_id", "ID_SOLICITUD")
    id_solicitud = id_solicitud.upper()
    solicitud = data.get("solicitud", {})
    to: str = solicitud.get("email", "")
    to = to.lower()
    solicitante_nombre: str = solicitud.get("solicitante", "SOLICITANTE_NOMBRE")
    solicitante_nombre = solicitante_nombre.upper()
    fecha_solicitud_iso = solicitud.get("fecha_solicitud", "")    
    fecha_solicitud = datetime.fromisoformat(fecha_solicitud_iso).strftime("%d/%m/%Y") if fecha_solicitud_iso else "dd/MM/yyyy"
    context = {
        "id_solicitud": id_solicitud,
        "solicitante_nombre": solicitante_nombre,
        "fecha_solicitud": fecha_solicitud,
    }
    config = Config(
        template="gau_ph_registro_solicitud",
        subject=f"Solicitud Registrada Exitosamente ({id_solicitud})",
        to=to,
        context=context
    )
    return config
    # return {
    #     "template": "gau_ph_registro_solicitud",
    #     "subject": "Solicitud Registrada Exitosamente",
    #     "to": solicitud.get("email", ""),
    #     "context": {
    #         "request_id": data.get("id", "N/A"),
    #         "solicitante": solicitud.get("solicitante", "")
    #     }
    # }

# 🗺️ Mapa explícito: sin decoradores, sin imports mágicos
STEP_HANDLERS = {
    "REGISTRO_SOLICITUD": _build_registro_solicitud
}

def send_notification(step_name: str, payload: dict, banner_path: str | None = None) -> bool:
    handler = STEP_HANDLERS.get(step_name)
    if not handler:
        logger.warning(f"⚠️ Paso no registrado: {step_name}")
        return False

    try:
        config = handler(payload)
        # if not config.get("to"):
        if not config.to:
            raise ValueError("No se encontró email destinatario en el payload")

        # html = render_template(config["template"], config["context"])
        html = render_template(config.template, config.context)
        return send_email(
            to=config.to,
            subject=config.subject,
            html_content=html,
            banner_path=banner_path
        )
    except Exception as e:
        logger.error(f"❌ Fallo en notificación para {step_name}: {e}")
        return False