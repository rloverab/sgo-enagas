from datetime import datetime, timezone
from pathlib import Path
import re
from typing import Optional
from fastapi import APIRouter, Query
from pycouchdb.client import Database
from pycouchdb.exceptions import NotFound, Conflict

from backend.core.database import database_manager as dbm
from backend.core.config import settings
from backend.core.email_sender import EmailSender
from backend.models.procedures.gau_ph_model import GauPHProcedure
from backend.models.process_extract_model import ProcessExtract
from backend.models.step_model import Step


router = APIRouter(
    prefix="/api/procedures",
    tags=["Procedimientos"],
    responses={404: {"description": "No encontrado"}}
)

@router.get(
        path="/{doc_id}",
        summary="Obtener un procedimiento mediante su ID",
        description="Devuelve las datos registrados de un procedimiento determinado"
)
async def get_procedure(doc_id: str):    
    db_procedures = dbm.get_database(db_name=settings.PROCEDURES_DB)
    
    try:    
        doc = db_procedures.get(doc_id=doc_id)
        return doc

    except NotFound:
        return {"description": "No encontrado"}

@router.get(
    path="/",
    summary="Lista de procedimientos registrados",
    description="Devuelve una lista de procedimientos registrados"
)
async def get_list_procedures(
    office: Optional[str] = Query(None, description="Oficina"),
    type: Optional[str] = Query(None, description="Tipo de proceso"),
    year: Optional[int] = Query(None, description="Año"),
    month: Optional[int] = Query(None, description="Mes"),
    seqId: Optional[int] = Query(None, description="Identificador único")
):
    
    # db_forms = app.state.db_forms
    db_procedures = dbm.get_database(db_name=settings.PROCEDURES_DB)    
    view_params = {}

# \ufff0

    if office:
        view_params["startkey"] = [office]
        view_params["endkey"] = [office,"\ufff0"]

        if type:
            view_params["startkey"].append(type)
            view_params["endkey"][-1] = type
            view_params["endkey"].append("\ufff0")

            if year:
                view_params["startkey"].append(year)
                view_params["endkey"][-1] = year
                view_params["endkey"].append("\ufff0")

                if month:
                    view_params["startkey"].append(month)
                    view_params["endkey"][-1] = month
                    view_params["endkey"].append("\ufff0")

                    if seqId:
                        view_params["startkey"].append(seqId)
                        view_params["endkey"][-1] = seqId
                        view_params["endkey"].append("\ufff0")

    else:
        view_params["startkey"] = [""]
        view_params["endkey"] = ["\ufff0"]
    
    print(view_params)


    docs_go = db_procedures.query(        
        name=f"procedures/list_view",
        **view_params

    )    
    
    # values = [Metadata(**doc["value"]["metadata"]) for doc in docs_go]
    values = [ProcessExtract(**doc["value"]) for doc in docs_go]
    # values = []
    return values

# @router.post(
#     path="/",
#     summary="Crea una nuevo procedimiento de prueba de hermeticidad.",
#     description="Genera un nuevo procedimiento con datos de identificación básicos (ID único, fecha de creación, etc.), listo para ser utilizado."
# )
# async def create_document_procedure(procedure: GauPHProcedure):
#     procedure_service = ProcedureService()
#     # procedure_repository = ProceduresRepository(db=dbm.get_database(settings.PROCEDURES_DB))
#     # doc_dict = procedure_repository.create_sequential_gau_ph(gau_ph=procedure)
#     doc_dict = procedure_service.create_sequential_procedure(procedure=procedure)   
#     result:GauPHProcedure = GauPHProcedure(**doc_dict)
#     email_sender = EmailSender(
#         _from= settings.EMAIL_ADDRESS,
#         password=settings.EMAIL_PASSWORD,
#         smtp_server=settings.EMAIL_SMTP,
#         port=settings.EMAIL_PORT
#     )
#     current_dir = Path(__file__).parent.parent
#     template_path = current_dir / "templates" / "body_notify.html"
#     banner_path = current_dir / "resources" / "banner.png"

#     with open(template_path, "r", encoding="utf-8") as f:
#         html = f.read()

#     dt_local = result.doc_created_at.astimezone(ZoneInfo("localtime"))

#     body:str = f"""
# <p>Se ha registrado una <strong>nueva solicitud de prueba de hermeticidad</strong> en el sistema.</p>

# <p>Detalles de la solicitud:</p>
# <ul>
#     <li><b>ID de solicitud:</b> {result.doc_id.upper()}</li>
#     <li><b>Solicitante:</b> {result.solicitud.solicitante.title()}</li>
#     <li><b>Contacto:</b> {result.solicitud.telefono}</li>
#     <li><b>Fecha de registro:</b> {dt_local.strftime("%d/%m/%Y - %I:%M %p")}</li>
# </ul>
# """
#     html = html.replace("{MENSAJE}",body)

#     email_sender.send_mail(        
#         to= "roger.lovera@enagas.gob.ve",
#         subject=f"Nueva solicitud pendiente: Prueba de hermeticidad ({result.doc_id.upper()})",
#         email="notificaciones@enagas.gob.ve",
#         body_html=html,
#         banner_path=banner_path
#     )
#     return doc_dict

@router.patch(
    path="/{doc_id}",
    summary="Actualiza parcialmente un procedimiento.",
    description="Modifica un procemientos existente."
)
async def update_procedure(doc_id:str, updates:dict):
    pattern = r'^([a-z]{2,4})-([a-z0-9]{2,4})-(\d{4})-(\d{2})-(\d{3,})$'
    regex = re.compile(pattern=pattern)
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

    if not regex.match(doc_id):
        raise ValueError("El ID debe tener el formato: oficina-prodedimiento-aaaa-mm-nnn")
    
    db:Database = dbm.get_database(settings.PROCEDURES_DB)    
    doc = db.get(doc_id=doc_id)
    
    if doc:
        now = datetime.now(timezone.utc)
        php = ProcessExtract(**doc)
        next_step = Step(**doc["nextStep"])

        for key in updates.keys():
            if key not in ["_id", "_rev"]:
                doc[key] = updates[key]                

        for log in doc["logs"]:
            if "createdAt" not in log:
                log["createdAt"] = now.isoformat().replace("+00:00", "Z")

        
        doc["updatedAt"] = now.isoformat().replace("+00:00", "Z")
        try:
            updated = db.save(doc=doc)
            print(next_step.current)

            if next_step.current == 'PH_NOTIFICAR_SA':
                php = GauPHProcedure(**updated)
                subject = "Instrucción para activar protocolo – Prueba de Hermeticidad"
                body = f"""                
<p>Estimado Supervisor de Área:</p>
<p>Le solicito activar el protocolo correspondiente para la aplicación de la Prueba de Hermeticidad.</p>
<p>A continuación, los datos del solicitante con quien deberá coordinar:</p>
<ul>
    <li><b>Nombre:</b> {php.solicitud.solicitante.title()}</li>
    <li><b>Teléfono:</b> {php.solicitud.telefono}</li>
    <li><b>Correo:</b> {php.solicitud.email.lower()}</li>
    <li><b>Ubicación del sistema:</b> {php.solicitud.estado.title()}. {php.solicitud.municipio.title()}. {php.solicitud.parroquia}. {php.solicitud.ubicacion.title()}</b> </li>
</ul>
<p>Quedo atento(a) a cualquier requerimiento.</p>
<p>Atentamente,<br>
<b>{php.logs[-1].user.person.first_name.title()} {php.logs[-1].user.person.first_last_name.title()}</b><br>
Gerente de Atención a Usuarios</p>
"""
                html_ = html.replace("{MENSAJE}",body)
                email_sender.send_mail(
                    to=php.solicitud.email.lower(),
                    email="notificaciones@enagas.gob.ve",
                    subject=subject,
                    body_html=html_,
                    banner_path=banner_path
                )
                
        except (Conflict, NotFound):
            pass
        return updated