# backend/notifications/dispatcher.py

from backend.notifications.gau.ph.builder import Builder
from backend.notifications.base import send_notification as send

import logging

logger = logging.getLogger(__name__)

STEP_HANDLERS = {
    "GAU_PH_REGISTRO_SOLICITUD": [ # Envía correos cuando se genera una nueva solicitud
        Builder.build_gerente_registro_solicitud,
        Builder.build_solicitante_registro_solicitud
    ],
    "GAU_PH_REGISTRO_SOLICITUD_RECORDATORIO": [ # Envía recordatorios por correos por una nueva solicitud sin atender
        Builder.build_gerente_registro_solicitud
    ],
    "GAU_PH_EVALUACION_SOLICITUD": [ 
        Builder.build_evalucion_solicitud,
        Builder.build_supervisor_gau_aprobacion,
    ],
    "GAU_PH_DESIGNACION_PRINCIPAL": [ # Enviar notificacion de asignación de técnicos a todos los involucrados hasta el momento
        Builder.build_designacion_principal
    ],
    "GAU_PH_DESIGNACION_OPERACIONES": [
        Builder.build_designacion_operaciones
    ],
    "GAU_PH_EVALUACION_COMPLEJIDAD": [
        Builder.build_evaluacion_complejidad
    ],
    "GAU_PH_CONTACTO_SOLICITANTE": [
        Builder.build_gau_ph_contacto_solicitante
    ]

}

async def send_notification(step_name: str, payload: dict, banner_path: str | None = None):
    await send(
        step_handlers=STEP_HANDLERS,
        step_name=step_name,
        payload=payload,
        banner_path=banner_path
    )