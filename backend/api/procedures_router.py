from pathlib import Path
from typing import Optional
from fastapi import APIRouter, Query
from pycouchdb.exceptions import NotFound

from backend.core.database import database_manager as dbm
from backend.core.config import settings
from backend.core.email_sender import EmailSender
from backend.models.procedures.gau_ph_model import GauPHProcedure
from backend.models.process_extract_model import ProcessExtract
from backend.services.procedure_service import ProcedureService
from backend.core.config import settings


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

@router.post(
    path="/",
    summary="Crea una nuevo procedimiento de prueba de hermeticidad.",
    description="Genera un nuevo procedimiento con datos de identificación básicos (ID único, fecha de creación, etc.), listo para ser utilizado."
)
async def create_document_procedure(procedure: GauPHProcedure):
    procedure_service = ProcedureService()
    # procedure_repository = ProceduresRepository(db=dbm.get_database(settings.PROCEDURES_DB))
    # doc_dict = procedure_repository.create_sequential_gau_ph(gau_ph=procedure)
    doc_dict = procedure_service.create_sequential_procedure(procedure=procedure)   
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

    body:str = """
<p>Se ha registrado una <strong>nueva solicitud de prueba de hermeticidad</strong> en el sistema.</p>

<p>Detalles de la solicitud:</p>
<ul>
    <li>ID de solicitud: #[ID]</li>
    <li>Solicitante: [Nombre / Empresa]</li>
    <li>Contacto: [correo o teléfono]</li>
    <li>Fecha de registro: [fecha y hora]</li>
</ul>
"""
    html = html.replace("{MENSAJE}",body)

    email_sender.send_mail(        
        to= "roger.lovera@enagas.gob.ve",
        subject=f"Nueva solicitud pendiente: Prueba de hermeticidad (ID #[ID])",
        email="notificaciones@enagas.gob.ve",
        body_html=html,
        banner_path=banner_path
    )
    return doc_dict