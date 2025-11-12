from backend.core.database import database_manager
from backend.core.config import settings

db = database_manager.get_database(settings.DB_NAME_FORMS)
print(db) 