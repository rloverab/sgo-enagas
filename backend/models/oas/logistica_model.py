from datetime import datetime
from typing import Literal, Optional

from pydantic import BaseModel, ConfigDict, Field

from backend.auth.schemas import UserResponse
from backend.models.common.base_document_model import BaseDocument
from backend.models.common.base_procedure_model import BaseProcedure

class Registro(BaseModel):
    accion: str
    fecha: datetime
    usuario: UserResponse
    nota: str

class LogisticaDetalles(BaseModel):
    requiere_viaticos: bool = Field(default=False, alias="requiereViaticos")
    monto_estimado: Optional[float] = Field(default=None, ge=0, description="Monto estimado en moneda local")

    requiere_transporte: bool = Field(default=False, alias="requiereTransporte")
    destino: Optional[str] = Field(default=None, min_length=1, max_length=200)

class SolicitudLogistica(BaseModel):
    source__document_id: str = Field(description="Id del documento de origen asociado al requerimiento")
    requiere_logistica: bool = Field(alias="requiereLogistica")
    detalles: Optional[LogisticaDetalles] = None

    model_config = ConfigDict(
        populate_by_name=True
    )

class DocumentoLogistica(BaseDocument):
    # Datos de la solicitus (origen)
    source_document_id: str = Field(alias="sourceDocumentId")
    requester_dept: str = Field(alias="requesterDept", description="Departamento solicitante")
    solicitud_original: Optional[SolicitudLogistica] = Field(alias="solicitudOriginal", default=None)

    # Datos de Gestión (OAS)
    status: Literal["pending","approved","rejected"] = "pending"
    monto_aprobado: Optional[float] = Field(alias="montoAprobado", default=None)
    fecha_aprobacion: Optional[datetime] = Field(alias="fechaAprobacion", default=None)
    aprobado_por: Optional[UserResponse] = Field(alias="aprobadoPor", default=None)

    # Historial de cambios (Audotoría)
    historial: list[Registro] = Field(default_factory=list)

    def model_post_init(self, context):
        self.type = "logistics_request"
        return super().model_post_init(context)

class DecisionLogistica(BaseModel):
    status: Literal["approved", "rejected"]
    monto_aprobado: Optional[float] = Field(alias="montoAprobado", default=None)
    observaciones: Optional[str] = Field(default=None)

    