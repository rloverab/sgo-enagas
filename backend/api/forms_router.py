from datetime import datetime, timezone
import re

from fastapi import APIRouter

from backend.models.common.base_form_model import BaseForm
from backend.services.form_service import FormService
from backend.core.database.manager import database_manager as dbm, Database, NotFound
from backend.core.config import settings

# from ..models.forms.base_form_model import BaseForm
# from ..services.form_service import FormService
# from ..core.database.manager import database_manager as dbm, Database
# from ..core.database.exceptions import NotFound
# from ..core.config import settings

router = APIRouter(
    prefix="/api/forms",
    tags=["Formularios"],
    responses={404: {"description": "No encontrado"}}
)

@router.get(
        path="/{doc_id}",
        summary="Obtener un formulario mediante su ID",
        description="Devuelve las respuestas de un formulario determinado"
)
async def get_form(doc_id: str):    
    db_forms = dbm.get_database(name=settings.DB_NAME_FORMS)
    
    try:    
        doc = db_forms.get(doc_id=doc_id)
        return doc

    except NotFound:
        return {"description": "No encontrado"}


@router.get(
    path="/",
    summary="Listar de formularios registrados",
    description="Devuelve una lista de formularios registrados"
)
async def get_forms():
    # db_forms = app.state.db_forms
    db_forms = dbm.get_database(name=settings.DB_NAME_FORMS)
    docs_go = db_forms.query(
        name="forms/list_view"
    )    
    values = [BaseForm(**doc["value"]) for doc in docs_go]    
    return values


@router.post(
    path="/{office}/{form}",
    summary="Crea un nuevo formulario vacío.",
    description="Genera un nuevo formulario con datos de identificación básicos (ID único, fecha de creación, etc.), listo para ser llenado."
)
async def create_document_form(office:str, form:int):
    # form_service:FormService = app.state.form_service
    # doc_dict = form_service.create_sequential_form(form=BaseForm(formOffice=office, formForm=form))
    form_service = FormService()
    doc_dict = form_service.create_sequential_form(form=BaseForm(formOffice=office, formForm=form))
    return doc_dict

@router.patch(
    path="/{doc_id}",
    summary="Actualiza parcialmente documentos de procedimientos.",
    description="Modifica documentos existente."
)
async def update_form(doc_id:str, updates:dict):
    pattern = r'^([a-z]{2,4})-form-(\d{2,})-(\d{4})-(\d{2})-(\d{3,})$'
    regex = re.compile(pattern=pattern)

    if not regex.match(doc_id):
        raise ValueError("El ID debe tener el formato: oficina-form-nn-aaaa-mm-nnn")
    
    db:Database = dbm.get_database(settings.DB_NAME_FORMS)    
    doc = db.get(doc_id=doc_id)

    if doc:
        for key in updates.keys():
            if key not in ["_id", "_rev"]:
                doc[key] = updates[key]

        now = datetime.now(timezone.utc)
        doc["updatedAt"] = now.isoformat().replace("+00:00", "Z")
        updated = db.save(doc=doc)
        return updated

        
