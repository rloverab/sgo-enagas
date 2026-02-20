
from backend.auth.schemas import UserResponse
from backend.core.config import settings
from backend.core.database.manager import database_manager as dbm

db = dbm.get_database(settings.DB_NAME)
result = db.view(
    ddoc="users", 
    view="by-department-position",
    include_docs=True)

rows = result.rows

for row in rows:
    user = UserResponse(**row.doc)
    print(user)
