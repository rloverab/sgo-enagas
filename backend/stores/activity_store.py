import asyncio
import re
from typing import Optional

from backend.core.database.exceptions import NotFound
from backend.core.database.manager import Database, database_manager as dbm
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
    
    async def get_activity(self, doc_id: str):
        """Obtener actividad por identificador"""
        await self._get_db()

        loop = asyncio.get_event_loop()

        def _get_activity_sync():    
            try:    
                doc = self._db.get(doc_id=doc_id)
                return doc

            except NotFound:
                raise NotFound(f"Actividad no encontrada: {doc_id}")
        
        return await loop.run_in_executor(None,_get_activity_sync, self._db, doc_id)

    async def get_activities(self,office: Optional[str], type: Optional[str], year: Optional[int], month: Optional[int], seqId: Optional[int]):
        """Obtener actividades"""
        await self._get_db()

        loop = asyncio.get_event_loop()
        
        def _get_activities_sync():
            key_start = [""]
            key_end = ["\ufff0"]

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
                    
            docs = self._db.view(
                ddoc="activities",
                view="all_activities",
                startkey=key_start,
                endkey=key_end
            )   

            return [ProcessExtract(**dict(doc)["value"]) for doc in docs.rows]
        
        return await loop.run_in_executor(executor=None, func=_get_activities_sync)
    
    async def update_activity(self, doc_id:str, updates:dict):
        """Actualiza parcial o totalmente una actividad"""
        await self._get_db()

        loop = asyncio.get_event_loop()

        def _update_activity():
            # print(updates)
            pattern = r'^([a-z]{2,4})-([a-z0-9]{2,4})-(\d{4})-(\d{2})-(\d{3,})$'
            regex = re.compile(pattern=pattern)

            if not regex.match(doc_id):
                raise ValueError("El ID debe tener el formato: oficina-prodedimiento-aaaa-mm-nnn")
            
            db:Database = dbm.get_database(settings.DB_NAME)    
            doc = dict(db.get(docid=doc_id))
            # print(doc)

            if doc:
                now = datetime.now(timezone.utc)
                # php = ProcessExtract(**doc)
                # next_step = Step(**doc["nextStep"])
                # suffix = updates["nextStep"]["current"][-3:]
                # suffix = updates["executedSteps"][-1]["step"]["current"][-3:]
                
                # if suffix in ["_SI","_NO"]:
                #     step_name = updates["nextStep"]["current"]
                # else:
                #     step_name = doc["nextStep"]["current"]
                # step_name = updates["nextStep"]["current"]
                step_name = updates["executedSteps"][-1]["step"]["id"]        

                for key in updates.keys():
                    if key not in ["_id", "_rev"]:
                        doc[key] = updates[key]                

                for log in doc["logs"]:
                    if "createdAt" not in log:
                        log["createdAt"] = now.isoformat().replace("+00:00", "Z")

                for executedStep in doc["executedSteps"]:
                    if "createdAt" not in executedStep:
                        executedStep["createdAt"] = now.isoformat().replace("+00:00", "Z")

                
                doc["updatedAt"] = now.isoformat().replace("+00:00", "Z")
                try:
                    updated = db.save(doc=doc)
                    send_notification_email(updated, step_name)
                except (Conflict, NotFound):
                    pass
                return updated

activity_store = ActivityStore()