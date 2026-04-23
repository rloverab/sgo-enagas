# notifications/handlers/ph_activity.py


from typing import List

from pydantic import BaseModel

from backend.notifications_old.registry import register_handler
from backend.notifications_old.engine import template_engine
from backend.notifications_old.service import email_service


class PHSolicitudContext(BaseModel):
    solicitud: dict
    executed_steps: List[dict]

    @property
    def solicitante_nombre(self) -> str:
        return self.solicitud["solicitante"].title()
    
    @property
    def usuario_ejecutor(self) -> dict:
        return self.executed_steps[-1]["user"]["person"]
    # solicitud: Solicitud
    # executed_steps: list[ExecutedStep]

    # @property
    # def solicitante_nombre(self) -> str:        
    #     return self.solicitud.solicitante.title()
    
    # @property
    # def usuario_ejecutor(self) -> str:
    #     return f"{self.executed_steps[-1].user.name_1.title()} {self.executed_steps[-1].user.last_name_1.title()}"
    
@register_handler("REGISTRO_SOLICITUD")
def handle_ph_notificar_solicitante(data: dict) -> bool:
    ctx = PHSolicitudContext.model_validate(data)
    
    subject = "Instrucción para activar protocolo – Prueba de Hermeticidad"
    context = {
        "solicitante_nombre": ctx.solicitante_nombre,
        "telefono": ctx.solicitud["telefono"],
        "email": ctx.solicitud["email"].lower(),
        "ubicacion": f"{ctx.solicitud['estado'].title()}, {ctx.solicitud['municipio'].title()}, {ctx.solicitud['parroquia']}, {ctx.solicitud['ubicacion'].title()}",
        "nombre_firmante": f"{ctx.usuario_ejecutor['first_name'].title()} {ctx.usuario_ejecutor['last_name_1'].title()}"
    }
    
    html_body = template_engine.render("ph_notificar_solicitante", context)
    
    return email_service.send(
        to=ctx.solicitud["email"].lower(),
        subject=subject,
        html_content=html_body
    )
    # ctx = PHSolicitudContext.model_validate(data)
    # subject = "Recepción de solicitud para activar protoloco - Prueba de Hermeticidad"
    # context = {
    #     "solicitud_nombre": ctx.solicitante_nombre,
    #     "telefono": ctx.solicitud.telefono,
    #     "email": ctx.solicitud.email,
    #     "ubicacion": f"{ctx.solicitud.estado.title()}. {ctx.solicitud.municipio.title()}. {ctx.solicitud.parroquia.title()}. {ctx.solicitud.ubicacion.title()}",
    #     "nombre_firmate": f"{ctx.usuario_ejecutor.title()}"
    # }

    # html_body = template_engine.render("ph_notificar_solicitante", context)

    # return email_services.send(
    #     to=ctx.solicitud.email.lower(),
    #     subject=subject,
    #     html_content=html_body
    # )