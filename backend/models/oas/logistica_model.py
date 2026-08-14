from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

from backend.api.auth.schemas import UserResponse
from backend.models.common.base_document_model import BaseDocument

class Registro(BaseModel):
    accion: str
    fecha: datetime
    usuario: UserResponse
    nota: str

class LogisticaDetalles(BaseModel):
    requiere_viaticos: bool = Field(default=False, alias="requiereViaticos")
    monto_estimado: float | None = Field(default=None, ge=0, description="Monto estimado en moneda local")

    requiere_transporte: bool = Field(default=False, alias="requiereTransporte")
    destino: str | None = Field(default=None, min_length=1, max_length=200)

class SolicitudLogistica(BaseModel):
    source__document_id: str = Field(description="Id del documento de origen asociado al requerimiento")
    requiere_logistica: bool = Field(alias="requiereLogistica")
    detalles: LogisticaDetalles | None = None

    model_config = ConfigDict(
        populate_by_name=True
    )

class DocumentoLogistica(BaseDocument):
    # Datos de la solicitus (origen)
    source_document_id: str = Field(alias="sourceDocumentId")
    requester_dept: str = Field(alias="requesterDept", description="Departamento solicitante")
    solicitud_original: SolicitudLogistica | None = Field(alias="solicitudOriginal", default=None)

    # Datos de Gestión (OAS)
    status: Literal["pending","approved","rejected"] = "pending"
    monto_aprobado: float | None = Field(alias="montoAprobado", default=None)
    fecha_aprobacion: datetime | None = Field(alias="fechaAprobacion", default=None)
    aprobado_por: UserResponse | None = Field(alias="aprobadoPor", default=None)

    # Historial de cambios (Audotoría)
    historial: list[Registro] = Field(default_factory=list)

    def model_post_init(self, context):
        self.type = "logistics_request"
        return super().model_post_init(context)

class DecisionLogistica(BaseModel):
    status: Literal["approved", "rejected"]
    monto_aprobado: float | None = Field(alias="montoAprobado", default=None)
    observaciones: str | None = Field(default=None)

    