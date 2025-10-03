from fastapi import APIRouter
from pycouchdb.exceptions import NotFound

from backend.core.database import database_manager as dbm
from backend.core.config import settings
from backend.core.email_sender import EmailSender
from backend.models.metadata_model import Metadata
from backend.models.procedures.gau_ph_model import GauPHProcedure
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
async def get_procedures():
    # db_forms = app.state.db_forms
    db_procedures = dbm.get_database(db_name=settings.PROCEDURES_DB)
    docs_go = db_procedures.query(
        name="procedures/list_view"
    )    
    values = [Metadata(**doc["value"]) for doc in docs_go]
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
    email_sender.send_mail(        
        to= "roger.lovera@enagas.gob.ve",
        subject="Solicitud registrada",
        email="notificaciones@enagas.gob.ve",
        body="<h1>Solicitud registrada</h1><br><h3>Prueba de Hermeticidad</h3>",
        body_type="html"
    )
    return doc_dict