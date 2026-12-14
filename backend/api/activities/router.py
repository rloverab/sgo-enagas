from fastapi import APIRouter, BackgroundTasks, Depends, Query

from backend.api.auth.security import get_current_user
from backend.api.activities.model import UpdateResponse
from backend.models.common.process_extract_model import ProcessExtract
from backend.data.repositories.activities.gau.ph.schemas import PhActivity
from backend.data.repositories.activities.store import store
from backend.data.repositories.activities.gau.ph.store import store as gau_ph_store
from backend.notifications.notification_service import notification_service
from backend.notifications.gau.ph.dispatcher import send_notification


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
def get_activity(
    doc_id: str, 
    fields: list[str] | None = Query(None, description="Lista de campos a obtener"),
    current_user: dict = Depends(get_current_user)
):    
    return store.get_activity(doc_id=doc_id,fields=fields)

@router.get(
    path="",
    summary="Obtener una lista de actividades registradas",
    description="Devuelve una lista de actividades registradas",
    response_model=list[ProcessExtract],
    response_model_by_alias=True
)
def get_activities(    
    office: str | None = Query(None, description="Oficina"),
    type: str | None = Query(None, description="Tipo de proceso"),
    year: int | None = Query(None, description="Año"),
    month: int | None = Query(None, description="Mes"),
    seqId: int | None = Query(None, description="Identificador único"),
    current_user: dict = Depends(get_current_user)
):
    return store.get_activities(
        office=office,
        type=type,
        year=year,
        month=month,
        seqId=seqId
    )

@router.get(
    path="/department/{id}",
    summary="Lista de actividades registradas filtradas por departamentos involucrados",
    description="Devuelve una lista de actividades registradas filtrado por departamentos involucrados",
    response_model=list[ProcessExtract],
    response_model_by_alias=True
)
def get_activities_by_department(
    id: str,
    current_user: dict = Depends(get_current_user)
):
    return store.get_activities_by_department(id)

@router.patch(
    path="/{doc_id}",
    summary="Actualiza parcialmente un procedimiento.",
    description="Modifica un procemientos existente.",
    response_model=UpdateResponse
)    
def update_activity(
    doc_id:str, 
    updates:dict,
    notify:bool = Query(default=False),
    bg_tasks: BackgroundTasks = None,
    current_user: dict = Depends(get_current_user)
):
    _id, status, _rev = store.update_activity(
        doc_id=doc_id,
        updates=updates
    )

    if notify and bg_tasks:
        executeSteps = updates.get("executedSteps", [])

        if executeSteps:
            try:
                last_step = executeSteps[-1]
                last_step_name = last_step["step"]["id"]

                data = {"_id": doc_id}

                notification_service.send_async(
                    send_notification=send_notification,
                    bg_tasks=bg_tasks,
                    step_name=f"{last_step_name}",
                    payload=data
                )

            except (KeyError, IndexError, TypeError) as e:
                pass

    # data = {"_id": doc_id}
    # last_step_name = updates["executedSteps"][-1]["step"]["id"]

    # if status and notify and bg_tasks:
    #     notification_service.send_async(
    #         bg_tasks=bg_tasks,
    #         step_name=f"{last_step_name}",
    #         payload=data
    #     )

    return UpdateResponse(
        _id=_id,
        _rev=_rev,
        status=status
    )

@router.post(
    path="/gau/ph",
    summary="Crea una nueva actividad de prueba de hermeticidad.",
    description="Genera un nueva actividad con datos de identificación básicos (ID único, fecha de creación, etc.), listo para ser utilizado.",
    response_model=PhActivity
)
def create_gau_ph_activity(
    activity: PhActivity,
    bg_tasks: BackgroundTasks = None,
    current_user: dict = Depends(get_current_user)
):
    created_activity = gau_ph_store.create_gau_ph_activity(activity)

    if bg_tasks and activity.executed_steps:
        last_step = activity.executed_steps[-1]
        step_name = last_step.step.id
        notification_service.send_async(
            send_notification=send_notification,
            bg_tasks=bg_tasks,
            step_name=step_name,
            payload=created_activity.model_dump(mode="json", by_alias=True)
        )   
            
    return created_activity