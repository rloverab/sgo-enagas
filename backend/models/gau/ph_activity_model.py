from datetime import datetime, time

from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator

from backend.auth.schemas import UserResponse
from backend.models.common.executed_step_model import ExecutedStep
from backend.models.common.base_activity_model import BaseActivity
from backend.models.common.step_v2_model import Step

class Solicitud(BaseModel):
    origen: str | None = None
    solicitante: str | None = None
    documento_identidad: str | None = Field(alias="documentoIdentidad", default=None)
    telefono: str | None = None
    email: str | None = None
    estado: str | None = None
    municipio: str | None = None
    parroquia: str | None = None
    ubicacion: str | None = None
    tipo_inmueble: str | None = Field(alias="tipoInmueble", default=None)
    detalle_inmueble_1: str | None = Field(alias="detalleInmueble1", default=None)
    detalle_inmueble_2: str | None = Field(alias="detalleInmueble2", default=None)
    detalle_inmueble_3: str | None = Field(alias="detalleInmueble3", default=None)
    referencia_inmueble: str | None = Field(alias="referenciaInmueble", default=None)
    fecha_solicitud: str = Field(alias="fechaSolicitud", default_factory=lambda: datetime.now().isoformat(timespec="seconds"))
    fecha_evaluacion: str | None = Field(alias="fechaEvaluacion", default=None)
    motivo_rechazo: str | None = Field(alias="motivoRechazo", default=None)

    @field_validator("fecha_evaluacion", mode="before")
    @classmethod
    def _transform_fecha(cls, v: str | None) -> str | None:
        if v == "update":
            # timespéc="seconds" evita microsegundos innecesarios en CouchDB
            return datetime.now().isoformat(timespec="seconds")
        return v

class PersonalDesignado(BaseModel):
    lideres: list[UserResponse] = Field(default_factory=list)
    apoyo: list[UserResponse] = Field(default_factory=list)
    fecha_designacion: str | None = Field(alias="fechaDesignacion", default_factory=lambda: datetime.now().isoformat(timespec="seconds"))

class EntrevistaTelefono(BaseModel):
    contacto_solicitante: str | None = Field(alias="contactoSolicitante", default=None)
    condiciones_cumplidas: str | None = Field(alias="condicionesCumplidas", default=None)
    motivo_no_condiciones: str | None = Field(alias="motivoNoCondiciones", default=None)
    opciones_fallo_contacto: list[str] | None = Field(alias="opcionesFalloContacto", default=None)
    fallo_otro_descripcion: list[str] | None = Field(alias="falloOtroDescripcion", default=None)

class CheckList(BaseModel):
    equipos_seguridad: list[str] = Field(default_factory=list, alias="equiposSeguridad")
    herramientas: list[str] = Field(default_factory=list)
    # equipos_seguridad: list[ItemModel] = Field(default_factory=list, alias="equiposSeguridad")
    # herramientas: list[ItemModel] = Field(default_factory=list)

class ListaChequeoPrueba(CheckList):
    # protocolo: list[ItemModel] = Field(default_factory=list)
    equipos_seguridad: list[str] = Field(default_factory=list, alias="equiposSeguridad")
    herramientas: list[str] = Field(default_factory=list)

class PsiTime(BaseModel):
    p: float
    t: time

class Tramo(BaseModel):
    tramo: int | None = None
    protocolo_tramo: list[str] = Field(default_factory=list, alias="protocoloTramo")
    descripcion: str | None = None
    especificacion: str | None = None
    p0: float | None = None
    p1: float | None = None
    p2: float | None = None
    p3: float | None = None
    t0: datetime | None = None
    t1: datetime | None = None
    t2: datetime | None = None
    t3: datetime | None = None
    v2: float | None = None
    v3: float | None = None
    resultado: str | None = None
    # lecturas: list[PsiTime] = Field(default_factory=list)
    # variaciones: list[float] = Field(default_factory=list)
    # observaciones: str | None = None 
    observaciones_equipos_regulacion: list[str] = Field(default_factory=list, alias="observacionesEquiposRegulacion")
    observaciones_mantenimiento: list[str] = Field(default_factory=list, alias="observacionesMantenimiento")
    observaciones_reemplazar_lst: list[str] = Field(default_factory=list, alias="observacionesReemplazarLst")
    observaciones_reubicar_lstT: list[str] = Field(default_factory=list, alias="observacionesReubicarLstT")
    observaciones_aplicar_ph_lst: list[str] = Field(default_factory=list, alias="observacionesAplicarPhLst")    

    model_config = ConfigDict(
        validate_assignment=True
    )    

    @model_validator(mode="after")
    def recalcular_todo(self) -> "Tramo":
        if self.lecturas:
            base = self.lecturas[0].p
            self.__dict__['variaciones'] = [round((base - l.p)/base, 2) for l in self.lecturas[1:]]
        else:
            self.__dict__['variaciones'] = []

        return self
    
class Prueba(BaseModel):
    protocolo_arreglo_mecanico: bool = Field(default=False, alias="protocoloArregloMecanico")
    tramos: list[Tramo] = Field(default_factory=list)

class PruebaHermeticidad(BaseModel):
    # Lista de Chequeo
    lista_chequeo: ListaChequeoPrueba | None = Field(default=None, alias="listaChequeo")    
    
    # Prueba de Hermeticidad
    prueba_hermeticidad: Prueba | None = Field(default=None, alias="pruebaHermeticidad")
    # tramos: list[Tramo] = []

class Programacion(BaseModel):
    fecha_hora_local: str | None = Field(alias="fechaHoraLocal", default=None)
    medio_contacto: str | None = Field(alias="medioContacto", default=None)
    observaciones: str | None = None
    

class PhActivity(BaseActivity):
    solicitud: Solicitud | None = Field(default=None)
    entrevista_telefono: EntrevistaTelefono | None = Field(alias="entrevistaTelefono", default=None)
    personal_gau: PersonalDesignado | None = Field(alias="personalGau", default=None)
    personal_go: PersonalDesignado | None = Field(alias="personalGo", default=None)
    programacion: Programacion | None = Field(default=None)
    check_list: CheckList | None = Field(alias="checkList", default=None)
    prueba_hermeticidad: PruebaHermeticidad | None = Field(alias="pruebaHermeticidad", default=None)
    steps: list[Step] | None = Field(default=None)
    executed_steps: list[ExecutedStep] | None = Field(alias="executedSteps", default=[])
    next_step: Step | None = Field(alias="nextStep", default=None)
    current_step_id: str | None = Field(alias="currentStepId", default=None)
    prueba_hermeticidad: PruebaHermeticidad | None = Field(alias="pruebaHermeticidad", default=None)    

    def model_post_init(self, context):
        self.type = "activity"
        return super().model_post_init(context)
    

# tramo = Tramo()
# tramo.lecturas.append(PsiTime(p=207, t=time(1,0,0)))
# tramo.lecturas.append(PsiTime(p=206.5, t=time(1,0,0)))
# tramo.lecturas.append(PsiTime(p=205, t=time(1,0,0)))
# aux = tramo.lecturas
# tramo.lecturas = aux
# print(tramo.model_dump_json(indent=4))
