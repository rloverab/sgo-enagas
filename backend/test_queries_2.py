import asyncio
from backend.api.auth.schemas import UserResponse
from backend.core.config import settings
from backend.core.database.manager import database_manager as dbm
from backend.stores.base_store import base_store

async def main():
    result = await base_store.find(selector={'_id': "gau-ph-2026-06-006"}, fields=["solicitud"])
    print(result)

async def create_db():
    db = await dbm.create_database("test_db")

asyncio.run(main())