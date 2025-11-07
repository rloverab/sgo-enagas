from typing import List, Optional
from pydantic import BaseModel, Field

from backend.enums.status_enum import Status
from backend.models.executed_step_model import ExecutedStep
from backend.models.procedures.base_procedure_model import BaseProcedure
from backend.models.step_model import Step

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

class EntrevistaTelefono(BaseModel):
    contacto_solicitante: Optional[str] = Field(alias="contactoSolicitante", default=None)
    condiciones_cumplidas: Optional[str] = Field(alias="condicionesCumplidas", default=None)
    motivo_no_condiciones: Optional[str] = Field(alias="motivoNoCondiciones", default=None)
    opciones_fallo_contacto: Optional[List[str]] = Field(alias="opcionesFalloContacto", default=None)
    fallo_otro_descripcion: Optional[List[str]] = Field(alias="falloOtroDescripcion", default=None)

class GauPHProcedure(BaseProcedure):
    solicitud: Optional[Solicitud] = Field(default=None)
    entrevista_telefono: Optional[EntrevistaTelefono] = Field(alias="entrevistaTelefono", default=None)
    steps: Optional[List[Step]] = Field(default=None)
    executedSteps: Optional[List[ExecutedStep]] = Field(alias="executedSteps", default=[])
    # next_step: Optional[Step] = Field(alias="nextStep" ,default=None)
    status: Optional[Status] = Field(default=None)