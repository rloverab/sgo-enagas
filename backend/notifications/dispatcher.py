# backend/notifications/dispatcher.py
from .template_engine import render_template
from .email_service import send_email
import logging

logger = logging.getLogger(__name__)

# 🔹 Funciones que preparan los datos para cada paso (100% explícitas)
def _build_registro_solicitud(data: dict) -> dict:
    sol = data.get("solicitud", {})
    return {
        "template": "gau_ph_registro_solicitud",
        "subject": "Solicitud Registrada Exitosamente",
        "to": sol.get("email", ""),
        "context": {
            "request_id": data.get("id", "N/A"),
            "solicitante": sol.get("solicitante", "")
        }
    }

def _build_ph_notificar_sa(data: dict) -> dict:
    sol = data.get("solicitud", {})
    steps = data.get("executed_steps", [])
    user = steps[-1].get("user", {}).get("person", {}) if steps else {}

    return {
        "template": "ph_notificar_sa",
        "subject": "Instrucción para activar protocolo – Prueba de Hermeticidad",
        "to": sol.get("email", "").lower(),
        "context": {
            "solicitante_nombre": sol.get("solicitante", "").title(),
            "telefono": sol.get("telefono", ""),
            "email": sol.get("email", "").lower(),
            "ubicacion": f"{sol.get('estado', '')}. {sol.get('municipio', '')}. {sol.get('parroquia', '')}. {sol.get('ubicacion', '')}",
            "nombre_firmante": f"{user.get('first_name', '')} {user.get('last_name_1', '')}".strip()
        }
    }

# 🗺️ Mapa explícito: sin decoradores, sin imports mágicos
STEP_HANDLERS = {
    "REGISTRO_SOLICITUD": _build_registro_solicitud,
    "PH_NOTIFICAR_SA": _build_ph_notificar_sa,
}

def send_notification(step_name: str, payload: dict, smtp_config: dict, banner_path: str | None = None) -> bool:
    handler = STEP_HANDLERS.get(step_name)
    if not handler:
        logger.warning(f"⚠️ Paso no registrado: {step_name}")
        return False

    try:
        config = handler(payload)
        if not config.get("to"):
            raise ValueError("No se encontró email destinatario en el payload")

        html = render_template(config["template"], config["context"])
        return send_email(
            to=config["to"],
            subject=config["subject"],
            html_content=html,
            smtp_config=smtp_config,
            banner_path=banner_path
        )
    except Exception as e:
        logger.error(f"❌ Fallo en notificación para {step_name}: {e}")
        return False