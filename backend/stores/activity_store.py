import asyncio
from typing import Dict, Optional

from backend.core.database.manager import database_manager as dbm
from backend.core.config import settings
from backend.models.common.process_extract_model import ProcessExtract

class ActivityStore:
    def __init__(self):
        # self._db = dbm.get_database(settings.DB_NAME)
        self._db = None

    async def _get_db(self):
        """Helper para obtener la DB solo si es necesario"""
        if self._db is None:
            self._db = await dbm.get_database(settings.DB_NAME)
        return self._db

    async def get_activities(self,office: Optional[str], type: Optional[str], year: Optional[int], month: Optional[int], seqId: Optional[int]):
        """Obtener actividades"""
        self._get_db()

        loop = asyncio.get_event_loop()
        
        def _get_activities_sync():
            db = dbm.get_database(name=settings.DB_NAME)
            view_params = {
                "startkey": [""],
                "endkey": ["\ufff0"]
            }

            if office:
                key_start = [office]
                key_end = [office, "\ufff0"]
                
                if type:
                    key_start.append(type)
                    key_end[-1] = type
                    key_end.append("\ufff0")
                    
                    if year:
                        key_start.append(year)
                        key_end[-1] = year
                        key_end.append("\ufff0")
                        
                        if month:
                            key_start.append(month)
                            key_end[-1] = month
                            key_end.append("\ufff0")
                            
                            if seqId:
                                key_start.append(seqId)
                                key_end[-1] = seqId                                

                view_params["startkey"] = key_start
                view_params["endkey"] = key_end
                    
            docs = db.view(
                ddoc="activities",
                view="all_activities",
                startkey=[""],
                endkey=["\ufff0"]
            )   

            return [ProcessExtract(**dict(doc)["value"]) for doc in docs.rows]
        
        return await loop.run_in_executor(executor=None, func=_get_activities_sync)