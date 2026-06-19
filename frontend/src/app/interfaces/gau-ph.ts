import { Status } from "../enums/status";
import { UserResponse } from "../services/auth/auth.service";
import { BaseDocument } from "./base-document";
import { ExecutedStep } from "./executedStep";
import { Log } from "./log";
import { Metadata } from "./metadata";
import { Step } from "./step";

export interface Solicitud {
    origen?: string;
    solicitante?: string;
    documentoIdentidad?: string;
    telefono?: string;
    email?: string;
    estado?: string;
    municipio?: string;
    parroquia?: string;
    ubicacion?: string;
    tipoInmueble?: string;
    detalleInmueble1?: string;
    detalleInmueble2?: string;
    detalleInmueble3?: string;    
    referenciaInmueble?: string;
    rif?: string;
    motivos?: string[];
    otroMotivo?: string;
    descripcionCase?: string;
    fechaSolicitud?: Date;
    fechaEvaluacion?: Date;
    solicitudAprobada?: boolean;
    motivoRechazo?: string;
}

export interface PersonalDesignado {
    lideres: UserResponse[]
    apoyo: UserResponse[]
    fechaDesignacion?: Date;
}

export interface ListaChequeoPrueba {
    equiposSeguridad: string[]
    herramientas: string[]
}

export interface Tramo {
    tramo?: number;
    protocoloTramo: string[];
    descripcion?: string;
    especificacion?: string;
    p0?: number;
    p1?: number;
    p2?: number;
    p3?: number;
    t0?: Date;
    t1?: Date;
    t2?: Date;
    t3?: Date;
    v2?: number;
    v3?: number;
    resultado?: string;
    observacionesEquiposRegulacion: string[];
    observacionesMantenimiento: string[];
    observacionesReemplazarLst: string[];
    observacionesReubicarLstT: string[];
    observacionesAplicarPhLst: string[];
}

export interface Prueba {
    protocoloArregloMecanico: boolean;
    tramos: Tramo[]
}

export interface PruebaHermeticidad {
    listaChequeo: ListaChequeoPrueba;
    pruebaHermeticidad: Prueba;
}

export interface Programacion {
    fechaHoraLoca?: string;
    medioContacto?: string;
    observaciones?: string;
}

export interface GauPH extends BaseDocument {
    metadata?: Metadata;
    solicitud?: Solicitud;

    personalGau?: PersonalDesignado;
    personalGo?: PersonalDesignado;
    programacion?: Programacion;
    pruebaHermeticidad?: PruebaHermeticidad;
    logs?: Log[];    
    steps?: Step[];    
    nextStep?: Step;
    executedSteps?: ExecutedStep[];
    currentStepId?: string;
    status?: Status;    
    // Status:
    //      1) Pendiente: Proceso creado pero no iniciado
    //      2) En curso: Proceso iniciado y está en ejecución
    //      3) Completado: Proceso finalizado exitósamente y se cumplió con el objetivo
    //      4) Cancelado: Proceso interrumpido antes de completarse

    // getStep(step: string): Step | undefined{
    //     return this.steps?.find(e => e.current == step);
    // }
}