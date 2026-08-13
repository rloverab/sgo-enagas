from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Query, status
from couchdb3.exceptions import NotFoundError, ConflictError

from backend.auth.security import get_current_user
from backend.core.database.exceptions import Conflict, NotFound
from backend.models.gau.ph_activity_model import PhActivity
from backend.stores.activity_store import activity_store
from backend.notifications.notification_service import notification_service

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
    # current_user: dict = Depends(get_current_user) 
):    
    activity = activity_store.get_activity(doc_id=doc_id,fields=fields)

    if activity:
        return activity
    else:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, 
            detail="Actividad no encontrada"
        )

    # try:    
    #     return await activity_store.get_activity(doc_id=doc_id,fields=fields)        
    # except NotFound as e:
    #     raise HTTPException(
    #         status_code=status.HTTP_404_NOT_FOUND, 
    #         detail="Actividad no encontrada"
    #     )

@router.get(
    path="",
    summary="Lista de actividades registradas",
    description="Devuelve una lista de actividades registradas"
)
def get_activities(
    current_user: dict = Depends(get_current_user), 
    office: str | None = Query(None, description="Oficina"),
    type: str | None = Query(None, description="Tipo de proceso"),
    year: int | None = Query(None, description="Año"),
    month: int | None = Query(None, description="Mes"),
    seqId: int | None = Query(None, description="Identificador único")
):
    return activity_store.get_activities(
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
def get_activities_by_department(
    id: str,
    current_user: dict = Depends(get_current_user)
):
    return activity_store.get_activities_by_department(id)

@router.patch(
    path="/{doc_id}",
    summary="Actualiza parcialmente un procedimiento.",
    description="Modifica un procemientos existente."
)    
async def update_activity(
    doc_id:str, 
    updates:dict,
    notify:bool = Query(default=False),
    bg_task: BackgroundTasks = None,
    current_user: dict = Depends(get_current_user)
):
    try:
        updated = await activity_store.update_activity(
            doc_id=doc_id,
            updates=updates
        )

        data = {"_id": doc_id}
        last_step_name = updates["executedSteps"][-1]["step"]["id"]

        if updated[1] and notify and bg_task:
            notification_service.send_async(
                bg_tasks=bg_task,
                step_name=f"{last_step_name}",
                payload=data
            )   
    except ConflictError as error:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT, 
            detail="El documento ha sido modificado por otro usuario"
        )
    except NotFoundError:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, 
            detail="Actividad no encontrada"
        )
    except Exception as error:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
            detail=error
        )

    return updated

@router.post(
    path="/gau/ph",
    summary="Crea una nueva actividad de prueba de hermeticidad.",
    description="Genera un nueva actividad con datos de identificación básicos (ID único, fecha de creación, etc.), listo para ser utilizado."
)
async def create_gau_ph_activity(
    activity: PhActivity,
    bg_task: BackgroundTasks = None,
    current_user: dict = Depends(get_current_user)
):
    try:
        created_activity = await activity_store.create_gau_ph_activity(activity)
        if bg_task:
            data = PhActivity.model_validate(created_activity)
            step_name = f"{data.executed_steps[-1].step.id}"
            notification_service.send_async(
                bg_tasks=bg_task,
                step_name=step_name,
                payload=created_activity
            )        
        return created_activity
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