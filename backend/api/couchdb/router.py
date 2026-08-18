from fastapi import APIRouter

from backend.database.manager import database_manager as dbm

router = APIRouter(prefix="/api/couchdb", tags=["CRUD"])

@router.post(
    path="/find"
)
def find(
    params: dict,
    # current_user: dict = Depends(get_current_user)
)-> list[dict]:
    selector = params["selector"]
    fields = params["fields"] if "fields" in params else []
    result = dbm.db.find(selector=selector, fields=fields)
    return result["docs"]