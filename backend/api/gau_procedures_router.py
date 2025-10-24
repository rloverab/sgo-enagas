from pathlib import Path
from zoneinfo import ZoneInfo
from fastapi import APIRouter

from backend.core.email_sender import EmailSender
from backend.core.config import settings
from backend.models.log_model import Log
from backend.models.procedures.gau_ph_model import GauPHProcedure
from backend.services.procedure_service import ProcedureService



router = APIRouter(
    prefix="/api/procedures",
    tags=["Gerencia de Atención a Usuarios"],
    responses={404: {"description": "No encontrado"}}
)

@router.post(
    path="/",
    summary="Crea una nuevo procedimiento de prueba de hermeticidad.",
    description="Genera un nuevo procedimiento con datos de identificación básicos (ID único, fecha de creación, etc.), listo para ser utilizado."
)
async def create_document_ph(procedure: GauPHProcedure) -> GauPHProcedure:
    procedure_service = ProcedureService()    
    doc_dict = procedure_service.create_sequential_procedure(procedure=procedure)   
    result:GauPHProcedure = GauPHProcedure(**doc_dict)
    email_sender = EmailSender(
        _from= settings.EMAIL_ADDRESS,
        password=settings.EMAIL_PASSWORD,
        smtp_server=settings.EMAIL_SMTP,
        port=settings.EMAIL_PORT
    )
    current_dir = Path(__file__).parent.parent
    template_path = current_dir / "templates" / "body_notify.html"
    banner_path = current_dir / "resources" / "banner.png"

    with open(template_path, "r", encoding="utf-8") as f:
        html = f.read()

    dt_local = result.doc_created_at.astimezone(ZoneInfo("localtime"))

    body:str = f"""
<p>Se ha registrado una <strong>nueva solicitud de prueba de hermeticidad</strong> en el sistema.</p>

<p>Detalles de la solicitud:</p>
<ul>
    <li><b>ID de solicitud:</b> {result.doc_id.upper()}</li>
    <li><b>Solicitante:</b> {result.solicitud.solicitante.title()}</li>
    <li><b>Teléfono:</b> {result.solicitud.telefono}</li>
    <li><b>Correo electrónico:</b> {result.solicitud.email.lower()}</li>
    <li><b>Fecha de registro:</b> {dt_local.strftime("%d/%m/%Y - %I:%M %p")}</li>
</ul>
"""
    html = html.replace("{MENSAJE}",body)

    email_sender.send_mail(        
        to= "roger.lovera@enagas.gob.ve",
        subject=f"Nueva solicitud pendiente: Prueba de hermeticidad ({result.doc_id.upper()})",
        email="notificaciones@enagas.gob.ve",
        body_html=html,
        banner_path=banner_path
    )
    return result