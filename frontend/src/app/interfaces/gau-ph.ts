import { Status } from "../enums/status";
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
}

export interface GauPH extends BaseDocument {
    metadata?: Metadata;
    solicitud?: Solicitud;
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