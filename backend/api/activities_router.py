from pathlib import Path
from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Query, status

from backend.auth.security import get_current_user
from backend.core.database.exceptions import Conflict, NotFound
from backend.core.config import settings
from backend.core.email_sender import EmailSender
from backend.models.common.executed_step_model import ExecutedStep
from backend.models.gau.ph_activity_model import PhActivity, Solicitud
from backend.notifications.dispatcher import send_notification
from backend.stores.activity_store import activity_store

SMTP_CONFIG = {
    "host": settings.EMAIL_SMTP,
    "port": settings.EMAIL_PORT,
    "sender": settings.EMAIL_ADDRESS,
    "password": settings.EMAIL_PASSWORD,
    "displayFrom": settings.EMAIL_DISPLAY_FROM,
    "tls": settings.EMAIL_USE_TLS
}
BANNER_PATH = settings.EMAIL_DEFAULT_BANNER_PATH  # o "backend/resources/banner.png"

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
async def get_activity(
    doc_id: str, 
    current_user: dict = Depends(get_current_user) 
):    
    try:    
        return await activity_store.get_activity(doc_id=doc_id)
    except NotFound as e:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, 
            detail="Actividad no encontrada"
        )

@router.get(
    path="",
    summary="Lista de actividades registradas",
    description="Devuelve una lista de actividades registradas"
)
async def get_activities(
    current_user: dict = Depends(get_current_user), 
    office: str | None = Query(None, description="Oficina"),
    type: str | None = Query(None, description="Tipo de proceso"),
    year: int | None = Query(None, description="Año"),
    month: int | None = Query(None, description="Mes"),
    seqId: int | None = Query(None, description="Identificador único")
):
    return await activity_store.get_activities(
        office=office,
        type=type,
        year=year,
        month=month,
        seqId=seqId
    )

@router.get(
    path="/department/{id}",
    summary="Lista de actividades registradas filtradas por departamentos involucrados",
    description="Devuelve una lista de actividades registradas filtrado por departamentos involucrados"
)
async def get_activities_by_department(
    id: str,
    current_user: dict = Depends(get_current_user)
):
    return await activity_store.get_activities_by_department(id)

@router.patch(
    path="/{doc_id}",
    summary="Actualiza parcialmente un procedimiento.",
    description="Modifica un procemientos existente."
)    
async def update_activity(
    doc_id:str, 
    updates:dict, 
    current_user: dict = Depends(get_current_user)
):
    try:

        activity = await activity_store.update_activity(
            doc_id=doc_id,
            updates=updates
        )
        # send_notification_email(updated, step_name)
        return activity
    except Conflict as error:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, 
            detail="El documento ha sido modificado por otro usuario"
        )
    except NotFound:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, 
            detail="Actividad no encontrada"
        )
    except Exception as error:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
            detail=error
        )
    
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
        # php = PhActivity(**obj)
        php = PhActivity.model_validate(obj)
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
        php = PhActivity.model_validate(obj)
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

@router.post(
    path="/gau/ph",
    summary="Crea una nueva actividad de prueba de hermeticidad.",
    description="Genera un nueva actividad con datos de identificación básicos (ID único, fecha de creación, etc.), listo para ser utilizado."
)
async def create_gau_ph_activity(
    activity: PhActivity,
    bg_tasks: BackgroundTasks,
    current_user: dict = Depends(get_current_user)
):
    try:
        created_activity =  await activity_store.create_gau_ph_activity(activity)

        if created_activity:
            executed_steps: list[ExecutedStep] = [ExecutedStep.model_validate(es) for es in created_activity.get('executedSteps', [])]
            last_executed_step = executed_steps[-1]
            solicitud: Solicitud = Solicitud.model_validate(created_activity.get("solicitud", {}))
            bg_tasks.add_task(
                send_notification, 
                last_executed_step.step.id, 
                solicitud.model_dump(), 
                SMTP_CONFIG, 
                BANNER_PATH
            )

        return create_gau_ph_activity
    except Conflict:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, 
            detail="El identificador (_id) del documento existente"
        )
    except Exception as error:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
            detail=error
        )