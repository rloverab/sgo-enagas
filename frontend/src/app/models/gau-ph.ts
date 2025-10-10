import { BaseDocument } from "./base-document";
import { Log } from "./log";
import { Metadata } from "./metadata";
import { Step } from "./step";

export class Solicitud {
    public origen?: string;
    public solicitante?: string;
    public documentoIdentidad?: string;
    public telefono?: string;
    public email?: string;
    public estado?: string;
    public municipio?: string;
    public parroquia?: string;
    public ubicacion?: string;
    public tipoInmueble?: string;
    public detalleInmueble1?: string;
    public detalleInmueble2?: string;
    public detalleInmueble3?: string;
    public referenciaInmueble?: string;    
}

export class GauPH extends BaseDocument {
    public metadata?: Metadata;
    public solicitud?: Solicitud;
    public logs?: Log[];    
    public steps?: Step[];
    public currentStep?: Number;    
    public status?: String;

    getCurrentStep(): Step | undefined{
        return this.steps?.find(e => e.currentStep == this.currentStep);
    }
}