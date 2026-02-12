from pathlib import Path
from zoneinfo import ZoneInfo
from fastapi import APIRouter

# from backend.core.email_sender import EmailSender
# from backend.core.config import settings
# from backend.models.log_model import Log
# from backend.models.procedures.gau_ph_model import GauPHProcedure
# from backend.services.procedure_service import ProcedureService

from ..core.email_sender import EmailSender
from ..core.config import settings
from ..models.procedures.gau_ph_model import GauPHProcedure
from ..services.procedure_service import ProcedureService



router = APIRouter(
    prefix="/api/activities",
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

    dt_local = result.created_at.astimezone(ZoneInfo("localtime"))

    subject_gau = f"Nueva solicitud pendiente: Prueba de hermeticidad ({result.id.upper()})"
    body_gau:str = f"""
    <p>Se ha registrado una <strong>nueva solicitud de prueba de hermeticidad</strong> en el sistema.</p>
    <p>Detalles de la solicitud:</p>
    <ul>
        <li><b>ID de solicitud:</b> {result.id.upper()}</li>
        <li><b>Solicitante:</b> {result.solicitud.solicitante.title()}</li>
        <li><b>Teléfono:</b> {result.solicitud.telefono}</li>
        <li><b>Correo electrónico:</b> {result.solicitud.email.lower()}</li>
        <li><b>Fecha de registro:</b> {dt_local.strftime("%d/%m/%Y - %I:%M %p")}</li>
    </ul>
    """
    html_gau = html.replace("{MENSAJE}",body_gau)
    subject_solicitante = f"Acuse de recibo – Solicitud de prueba de hermeticidad"
    body_solicitante = f"""
    <p>Estimado(a) solicitante:</p>
    <p>Reciba un cordial saludo.</p>
    <p>Por medio del presente, confirmamos la recepción de su solicitud de prueba de hermeticidad, presentada el día {result.created_at.strftime("%d/%m/%Y")}.</p>
    <p>Su solicitud ha sido registrada con el identificador: <b>{result.id.upper()}</b> y será evaluada conforme al procedimiento establecido. En las próximas horas, recibirá una misiva formal de admisión o, en su caso, una comunicación con los requisitos faltantes.</p>
    <p>Quedamos atentos a cualquier duda.</p>
    <p>Atentamente,<br>
    <b>Gerencia de Atención a Usuarios</b><br>
    Ente Nacional del Gas</p>    
    """    
    html_solicitante = html.replace("{MENSAJE}",body_solicitante)

    email_sender.send_mail(        
        to= "roger.lovera@enagas.gob.ve",
        subject=subject_gau,
        email="notificaciones@enagas.gob.ve",
        body_html=html_gau,
        banner_path=banner_path
    )

    email_sender.send_mail(        
        # to="roger.lovera@enagas.gob.ve",
        to=result.solicitud.email.lower(),
        subject=subject_solicitante,
        email="notificaciones@enagas.gob.ve",
        body_html=html_solicitante,
        banner_path=banner_path
    )
    return result