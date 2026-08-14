import asyncio
from backend.api.auth.schemas import UserResponse
from backend.core.config import settings
from backend.core.database.manager import database_manager as dbm

async def main():
    db = await dbm.get_database(settings.DB_NAME)
    result = db.view(
        ddoc="users", 
        view="by_department_position",
        include_docs=True)

    rows = result.rows

    for row in rows:
        user = UserResponse(**row.doc)
        print(user)

async def create_db():
    db = await dbm.create_database("test_db")

asyncio.run(create_db())