from datetime import datetime, timezone
import re
from typing import Optional

from backend.core.database.exceptions import Conflict, NotFound
from backend.models.common.metadata_model import Metadata
from backend.models.common.process_extract_model import ProcessExtract
from backend.models.gau.ph_activity_model import PhActivity
from backend.services.counter_service import CounterService
from backend.stores.base_store import BaseStore

class ActivityStore(BaseStore):
    async def get_activity(self, doc_id: str, fields: list[str] | None = None):
        """Obtener actividad por identificador"""
        print(fields)
        try:
            # doc = await self.get(doc_id=doc_id)
            results = await self.find(
                selector={"_id": doc_id},
                fields=fields
            )
            docs: list[dict] | None = results.get("docs")
            return docs[0]

        except NotFound:
            raise NotFound(f"Actividad no encontrada: {doc_id}")

    async def get_activities(self,office: Optional[str], type: Optional[str], year: Optional[int], month: Optional[int], seqId: Optional[int]):
        """Obtener actividades"""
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
                    
        view_rows = await self.view(
            ddoc="activities",
            view="all_activities",
            startkey=key_start,
            endkey=key_end
        )   

        return [ProcessExtract.model_validate(view_row.value) for view_row in view_rows]
    
    async def get_activities_by_department(self, id: str):
        view_rows = await self.view(
            ddoc="activities",
            view="by_department",
            key=f'"{id}"'
        )

        return [ProcessExtract.model_validate(view_row.value) for view_row in view_rows]


    
    async def update_activity(self, doc_id:str, updates:dict):
        """Actualiza parcial o totalmente una actividad"""
        pattern = r'^([a-z]{2,4})-([a-z0-9]{2,4})-(\d{4})-(\d{2})-(\d{3,})$'
        regex = re.compile(pattern=pattern)

        if not regex.match(doc_id):
            raise ValueError("El ID debe tener el formato: oficina-prodedimiento-aaaa-mm-nnn")
        
        try:
            doc = await self.get(doc_id)
            now = datetime.now(timezone.utc)
            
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

            return await self.save(doc)
            # send_notification_email(updated, step_name)
            # return updated
        except (Conflict, NotFound):
            raise
    
    async def _create_activity(self, activity: dict):                
        # Validación de campos obligatorios
        if not activity:
            raise ValueError("activity debe estar instanciado")
        
        if not activity["metadata"]:
            raise ValueError("activity.metadata debe estar instanciado")

        if not activity["metadata"]["office"]:
            raise ValueError("office es obligatorio")
        
        if not activity["metadata"]["type"]:
            raise ValueError("type es obligatorio")
        
        metadata = Metadata.model_validate(activity["metadata"])

        # Obtenemos el servicio de contador        
        counter_service = CounterService()        

        # Aseguramos que tenga los campos necesarios
        now = datetime.now()

        if metadata.year is None:
            metadata.year = now.year

        if metadata.month is None:
            metadata.month = now.month

        # Obtener el proximo ID secuencial
        office_code = metadata.office.code
        type_code = metadata.type.code
        year = metadata.year
        month = metadata.month
        counter_id = f"counter:{office_code}:{type_code}:{year:04d}:{month:02d}"
        seq_id = await counter_service.get_next_id(counter_id)

        # Generar el _id con el patrón
        metadata.seq_id = seq_id
        activity["_id"] = f"{office_code}-{type_code}-{year:04d}-{month:02d}-{seq_id:03d}".lower()
        activity["metadata"] = metadata.model_dump(exclude=["id"])


        # Guardar
        try:
            _, _, doc_rev = await self.save(doc=activity)
            activity["_rev"] = doc_rev
            return activity
        except NotFound:
            raise
        
    
    async def create_gau_ph_activity(self, activity: PhActivity):
        try:
            activity = activity.model_dump(
                mode="json", 
                by_alias=True, 
                exclude_none=True, 
                exclude=["rev"]
            )
            created_activity = await self._create_activity(activity)
            
            # # Enviar notificación            
            # if created_activity:
            #     executed_steps: list[ExecutedStep] = [ExecutedStep.model_validate(es) for es in created_activity.get('executedSteps', [])]
            #     last_executed_step = executed_steps[-1]
            #     solicitud: Solicitud = Solicitud.model_validate(created_activity.get("solicitud", {}))
            #     print(solicitud.model_dump_json(indent=4))
                

            return created_activity
        except:
            raise

activity_store = ActivityStore()