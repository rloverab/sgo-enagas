from backend.core.database.exceptions import Conflict
from backend.models.common.notification_audit_log_model import NotificationAuditLog
from backend.stores.base_store import BaseStore


class NotificationAuditStore(BaseStore):
    async def save_log(self, log: NotificationAuditLog):
        """
        Guarda el registro de auditoría. 
        Retorna el _id del documento o None si falla.
        """
        try:            
            return await self.save(log.model_dump(mode="json", exclude_none=True, by_alias=True))
        except Conflict:
            raise

# Patrón singleton
notification_audit_store = NotificationAuditStore()