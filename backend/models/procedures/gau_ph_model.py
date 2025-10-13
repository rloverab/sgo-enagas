from typing import List, Optional
from pydantic import BaseModel, Field

from backend.enums.status_enum import Status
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

class GauPHProcedure(BaseProcedure):
    solicitud: Optional[Solicitud] = Field(default=None)   
    steps: Optional[List[Step]] = Field(default=None)
    current_step: Optional[int] = Field(alias="currentStep" ,default=None)
    status: Optional[Status] = Field(default=None)