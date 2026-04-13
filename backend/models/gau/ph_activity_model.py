from pydantic import BaseModel, Field

from backend.auth.schemas import UserResponse
from backend.enums.status_enum import Status
from backend.models.common.executed_step_model import ExecutedStep
from backend.models.common.base_activity_model import BaseActivity
from backend.models.common.step_v2_model import Step

class Solicitud(BaseModel):
    origen: str | None = Field(default=None)
    solicitante: str | None = Field(default=None)
    documento_identidad: str | None = Field(alias="documentoIdentidad", default=None)
    telefono: str | None = Field(default=None)
    email: str | None = Field(default=None)
    estado: str | None = Field(default=None)
    municipio: str | None = Field(default=None)
    parroquia: str | None = Field(default=None)
    ubicacion: str | None = Field(default=None)
    tipo_inmueble: str | None = Field(alias="tipoInmueble", default=None)
    detalle_inmueble1: str | None = Field(alias="detalleInmueble1", default=None)
    detalle_inmueble2: str | None = Field(alias="detalleInmueble2", default=None)
    detalle_inmueble3: str | None = Field(alias="detalleInmueble3", default=None)
    referencia_inmueble: str | None = Field(alias="referenciaInmueble", default=None)

class PersonalDesignado(BaseModel):
    lideres: list[UserResponse] = Field(default=list)
    apoyo: list[UserResponse] = Field(default=list)

class EntrevistaTelefono(BaseModel):
    contacto_solicitante: str | None = Field(alias="contactoSolicitante", default=None)
    condiciones_cumplidas: str | None = Field(alias="condicionesCumplidas", default=None)
    motivo_no_condiciones: str | None = Field(alias="motivoNoCondiciones", default=None)
    opciones_fallo_contacto: list[str] | None = Field(alias="opcionesFalloContacto", default=None)
    fallo_otro_descripcion: list[str] | None = Field(alias="falloOtroDescripcion", default=None)

class CheckList(BaseModel):
    equipos_seguridad: list[str] = Field(default_factory=list, alias="equiposSeguridad")
    herramientas: list[str] = Field(default_factory=list)

class PhActivity(BaseActivity):
    solicitud: Solicitud | None = Field(default=None)
    entrevista_telefono: EntrevistaTelefono | None = Field(alias="entrevistaTelefono", default=None)
    personal_gau: PersonalDesignado | None = Field(alias="personalGau", default=None)
    personal_go: PersonalDesignado | None = Field(alias="personalGo", default=None)
    check_list: CheckList | None = Field(alias="checkList", default=None)

    steps: list[Step] | None = Field(default=None)
    executed_steps: list[ExecutedStep] | None = Field(alias="executedSteps", default=[])
    current_step_id: str | None = Field(alias="currentStepId", default=None)
    # status: Status | None = Field(default=None)

    def model_post_init(self, context):
        self.type = "activity"
        return super().model_post_init(context)