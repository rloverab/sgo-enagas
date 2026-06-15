from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Query, status

from backend.stores.base_store import base_store

router = APIRouter(prefix="/api/couchdb", tags=["CRUD"])

@router.post(
    path="/find"
)
async def find(
    params: dict,
    # current_user: dict = Depends(get_current_user)
)-> list[dict]:
    try:
        print(params)
        selector = params["selector"]
        fields = params["fields"] if "fields" in params else []
        result = await base_store.find(selector=selector, fields=fields)
        return result["docs"]
    except Exception as error:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
            detail=error
        )
    