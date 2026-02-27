from typing import List, Optional
from pydantic import BaseModel, Field

from backend.auth.schemas import UserResponse
from backend.enums.status_enum import Status
from backend.models.executed_step_model import ExecutedStep
from backend.models.procedures.base_procedure_model import BaseProcedure
from backend.models.step_v2_model import Step

# from ...enums.status_enum import Status
# from ..executed_step_model import ExecutedStep
# from .base_procedure_model import BaseProcedure
# from ..step_v2_model import Step

class Solicitud(BaseModel):
    origen: Optional[str] = Field(default=None)
    solicitante: Optional[str] = Field(default=None)
    documento_identidad: Optional[str] = Field(alias="documentoIdentidad", default=None)
    telefono: Optional[str] = Field(default=None)
    email: Optional[str] = Field(default=None)
    estado: Optional[str] = Field(default=None)
    municipio: Optional[str] = Field(default=None)
    parroquia: Optional[str] = Field(default=None)
    ubicacion: Optional[str] = Field(default=None)
    tipo_inmueble: Optional[str] = Field(alias="tipoInmueble", default=None)
    detalle_inmueble1: Optional[str] = Field(alias="detalleInmueble1", default=None)
    detalle_inmueble2: Optional[str] = Field(alias="detalleInmueble2", default=None)
    detalle_inmueble3: Optional[str] = Field(alias="detalleInmueble3", default=None)
    referencia_inmueble: Optional[str] = Field(alias="referenciaInmueble", default=None)

class PersonalDesignado(BaseModel):
    supervisores: List[UserResponse] = Field(default=list)
    tecnicos: List[UserResponse] = Field(default=list)

class EntrevistaTelefono(BaseModel):
    contacto_solicitante: Optional[str] = Field(alias="contactoSolicitante", default=None)
    condiciones_cumplidas: Optional[str] = Field(alias="condicionesCumplidas", default=None)
    motivo_no_condiciones: Optional[str] = Field(alias="motivoNoCondiciones", default=None)
    opciones_fallo_contacto: Optional[List[str]] = Field(alias="opcionesFalloContacto", default=None)
    fallo_otro_descripcion: Optional[List[str]] = Field(alias="falloOtroDescripcion", default=None)

class GauPHProcedure(BaseProcedure):
    solicitud: Optional[Solicitud] = Field(default=None)
    entrevista_telefono: Optional[EntrevistaTelefono] = Field(alias="entrevistaTelefono", default=None)
    personal_gau: Optional[PersonalDesignado] = Field(alias="personalGau", default=None)
    personal_go: Optional[PersonalDesignado] = Field(alias="personalGo", default=None)
    steps: Optional[List[Step]] = Field(default=None)
    executed_steps: Optional[List[ExecutedStep]] = Field(alias="executedSteps", default=[])
    current_step_id: Optional[str] = Field(alias="currentStepId", default=None)
    status: Optional[Status] = Field(default=None)

    def model_post_init(self, context):
        self.type = "activity"
        return super().model_post_init(context)