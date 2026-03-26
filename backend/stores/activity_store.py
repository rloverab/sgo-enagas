import asyncio
from datetime import datetime, timezone
import re
from typing import Optional

from backend.core.database.exceptions import Conflict, NotFound
from backend.core.database.manager import Database, database_manager as dbm
from backend.core.config import settings
from backend.models.common.base_activity_model import BaseActivity
from backend.models.common.process_extract_model import ProcessExtract
from backend.models.gau.ph_procedure_model import PhActivity
from backend.services.counter_service import CounterService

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

        def _update_activity_sync():
            # print(updates)
            pattern = r'^([a-z]{2,4})-([a-z0-9]{2,4})-(\d{4})-(\d{2})-(\d{3,})$'
            regex = re.compile(pattern=pattern)

            if not regex.match(doc_id):
                raise ValueError("El ID debe tener el formato: oficina-prodedimiento-aaaa-mm-nnn")
            
            # db:Database = dbm.get_database(settings.DB_NAME)    
            doc = dict(self._db.get(docid=doc_id))
            # print(doc)

            if doc:
                now = datetime.now(timezone.utc)                
                # step_name = updates["executedSteps"][-1]["step"]["id"]        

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
                    updated = self._db.save(doc=doc)
                    # send_notification_email(updated, step_name)
                except (Conflict, NotFound):
                    pass
                return updated
        return await loop.run_in_executor(None, _update_activity_sync)
    
    async def _create_activity(self, activity: dict):                
        await self._get_db()

        loop = asyncio.get_event_loop()

        # Validación de campos obligatorios
        if not activity:
            raise ValueError("activity debe estar instanciado")
        
        if not activity["metadata"]:
            raise ValueError("activity.metadata debe estar instanciado")

        if not activity["metadata"]["office"]:
            raise ValueError("office es obligatorio")
        
        if not activity["metadata"]["type"]:
            raise ValueError("type es obligatorio")
        
        # Obtenemos el servicio de contador
        counter_service = CounterService()

        # Aseguramos que tenga los campos necesarios
        now = datetime.now()

        if "year" not in activity["metadata"]:
            activity["metadata"]["year"] = now.year

        if "month" not in activity["metadata"]:
            activity["metadata"]["month"] = now.month

        # Obtener el proximo ID secuencial
        office_code = activity["metadata"]["office"]["code"]
        type_code = activity["metadata"]["type"]["code"]
        year = activity["metadata"]["year"]
        month = activity["metadata"]["month"]
        counter_id = f"counter:{office_code}:{type_code}:{year:04d}:{month:02d}"
        seq_id = await counter_service.get_next_id(counter_id=counter_id)

        # Convertir a dic listo para CouchDB
        # doc = activity.model_dump(mode="json", by_alias=True, exclude_none=True)
        
        # Generar el _id con el patrón
        activity["metadata"]["seqId"] = seq_id
        activity["_id"] = f"{office_code}-{type_code}-{year:04d}-{month:02d}-{seq_id:03d}".lower()

        # Guardar        
        doc_id, status, doc_rev = self._db.save(doc=activity)
        new_doc = dict(self._db.get(docid=doc_id))
        return new_doc
    
    async def create_gau_ph_activity(self, activity: PhActivity):        
        return await self._create_activity(
            activity.model_dump(mode="json", by_alias=True, exclude_none=True, exclude=["rev"])
        )

activity_store = ActivityStore()