from datetime import datetime, timezone
from pathlib import Path
import re
from typing import Optional
from fastapi import APIRouter, HTTPException, Query, status

from backend.core.database.manager import database_manager as dbm, Database
from backend.core.database.exceptions import NotFound, Conflict
from backend.core.config import settings
from backend.core.email_sender import EmailSender
from backend.models.procedures.gau_ph_model import GauPHProcedure
from backend.models.process_extract_model import ProcessExtract

# from ..core.database.manager import database_manager as dbm, Database
# from ..core.database.exceptions import NotFound, Conflict
# from ..core.config import settings
# from ..core.email_sender import EmailSender
# from ..models.procedures.gau_ph_model import GauPHProcedure
# from ..models.process_extract_model import ProcessExtract

router = APIRouter(
    prefix="/api/activities",
    tags=["Actividades"],
    responses={404: {"description": "No encontrado"}}
)

@router.get(
        path="/{doc_id}",
        summary="Obtener un procedimiento mediante su ID",
        description="Devuelve las datos registrados de un procedimiento determinado"
)
async def get_procedure(doc_id: str):    
    db = dbm.get_database(name=settings.DB_NAME)
    
    try:    
        doc = db.get(doc_id=doc_id)
        return doc

    except NotFound:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, 
            detail="Procedimiento no encontrado"
        )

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
    db = dbm.get_database(name=settings.DB_NAME)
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
    
    # docs = db_procedures.query(        
    #     name="activities/list_view",
    #     **view_params

    # )    
    docs = db.view(
        ddoc="activities",
        view="list_view",
        startkey=[""],
        endkey=["\ufff0"]
    )   

    # print("- "*40)
    # for row in docs.rows:
    #     print(json.dumps(dict(row), indent=4))
    #     break
    # print("- "*40)

    return [ProcessExtract(**dict(doc)["value"]) for doc in docs.rows]    

@router.patch(
    path="/{doc_id}",
    summary="Actualiza parcialmente un procedimiento.",
    description="Modifica un procemientos existente."
)
async def update_procedure(doc_id:str, updates:dict):
    pattern = r'^([a-z]{2,4})-([a-z0-9]{2,4})-(\d{4})-(\d{2})-(\d{3,})$'
    regex = re.compile(pattern=pattern)

    if not regex.match(doc_id):
        raise ValueError("El ID debe tener el formato: oficina-prodedimiento-aaaa-mm-nnn")
    
    db:Database = dbm.get_database(settings.DB_NAME)    
    doc = dict(db.get(docid=doc_id))

    if doc:
        now = datetime.now(timezone.utc)
        # php = ProcessExtract(**doc)
        # next_step = Step(**doc["nextStep"])
        # suffix = updates["nextStep"]["current"][-3:]
        # suffix = updates["executedSteps"][-1]["step"]["current"][-3:]
        
        # if suffix in ["_SI","_NO"]:
        #     step_name = updates["nextStep"]["current"]
        # else:
        #     step_name = doc["nextStep"]["current"]
        # step_name = updates["nextStep"]["current"]
        step_name = updates["executedSteps"][-1]["step"]["id"]        

        for key in updates.keys():
            if key not in ["_id", "_rev"]:
                doc[key] = updates[key]                

        for log in doc["logs"]:
            if "createdAt" not in log:
                log["createdAt"] = now.isoformat().replace("+00:00", "Z")

        for executedStep in doc["executedSteps"]:
            if "createdAt" not in executedStep:
                executedStep["createdAt"] = now.isoformat().replace("+00:00", "Z")

        
        doc["updatedAt"] = now.isoformat().replace("+00:00", "Z")
        try:
            updated = db.save(doc=doc)
            send_notification_email(updated, step_name)
        except (Conflict, NotFound):
            pass
        return updated
    
def send_notification_email(obj: dict, step_name:str):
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

    if step_name == 'PH_NOTIFICAR_SA':
        php = GauPHProcedure(**obj)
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
<b>{php.executed_steps[-1].user.person.first_name.title()} {php.executed_steps[-1].user.person.last_name_1.title()}</b><br>
Gerente de Atención a Usuarios</p>
"""
        html_ = html.replace("{MENSAJE}",body)
        send = email_sender.send_mail(
            to=php.solicitud.email.lower(),
            email="notificaciones@enagas.gob.ve",
            subject=subject,
            body_html=html_,
            banner_path=banner_path
        )
    elif step_name in ["PH_NOTIFICAR_SOLICITANTE_SI", "PH_NOTIFICAR_GAU_NO_FACTIBLE_NO"]:
        php = GauPHProcedure(**obj)
        result: str = ""
        details: str = ""

        if php.entrevista_telefono.contacto_solicitante == "si":
            result += "Contacto establecido"

            if php.entrevista_telefono.condiciones_cumplidas == "si":
                result += " - condiciones favorables"
                details = f"""
                    <p><b>Detalles:</b></p>
                    <ul>
                        <li>Se estableció comunicación telefónica con el solicitante el día INSERTAR_FECHA.</li>
                        <li>Se verificó que <b>sí se cumplen las condiciones técnicas y logísticas</b> para la aplicación de la prueba.</li>
                        <li>Próximo paso: designar analista técnico y personal técnico para la aplicación de la prueba. </li>
                    </ul>
                    """                
            elif php.entrevista_telefono.condiciones_cumplidas == "no":
                result += " - condiciones no favorables"
                details = f"""
                    <p><b>Detalles:</b></p>
                    <ul>
                        <li>Se estableció comunicación telefónica con el solicitante el día INSERTAR_FECHA.</li>
                        <li><b>No se cumplen las condiciones</b> para aplicar la prueba.</li>
                    </ul>
                    <p>
                    <p>Motivos reportados:</p>
                    {php.entrevista_telefono.motivo_no_condiciones.upper()}
                    </p>
                    <p>Acción derivada:</p>
                    <p>Dado que no se cumplen las condiciones mínimas requeridas, <b>se procede al cierre del trámite</b> conforme al protocolo operativo.</p>
                    """
        elif php.entrevista_telefono.contacto_solicitante == "no":
            result += "No se logró contacto"
            details = f"""
            <p>
            <b>Motivos reportados:</b></br>
            <ul>
            {[f"<li>{str(m).title()}</li>" for m in php.entrevista_telefono.opciones_fallo_contacto]}
            </ul>
            </p>
            """
        subject = f"Seguimiento: Contacto con solicitante – Prueba de Hermeticidad ({php.id.upper()})"
        body = f"""
            <p>Estimado(a) Gerente de Atención a Usuarios:</p>
            <p>Se informa el resultado del intento de contacto con el solicitante de la <b>Prueba de Hermeticidad</b> ({php.id.upper()}):</p>
            <p><b>Resultado del contacto:</b></p>
            <p>{result}</p>
            <p>{details}</p>
            <p>Quedo atento(a) a cualquier observación.</p>
            <p>Atentamente,<br>
            <b>Supervisor de Área</b><br>
            Gerencia de Atención a Usuarios</p>
            """
        html_ = html.replace("{MENSAJE}",body)
        send = email_sender.send_mail(
            to=php.solicitud.email.lower(),
            email="notificaciones@enagas.gob.ve",
            subject=subject,
            body_html=html_,
            banner_path=banner_path
        )