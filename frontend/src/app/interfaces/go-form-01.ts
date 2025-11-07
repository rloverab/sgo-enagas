import { BaseForm } from "./base-form";
// import { BaseObject } from "./base-object";

// export class GoForm01 extends BaseObject {
export interface GoForm01 extends BaseForm {
    //Documento (Prefijo?: doc)
    // public docYear?: number = 0;
    // public docMonth?: number = 0;
    // public docId?: number = 0
    
    //Form Step 01 - Datos de la estación (Prefijo?: est)
    estNombre?: string;
    estRif?: string;
    estEstado?: string;
    estMunicipio?: string;
    estParroquia?: string;
    estDireccion?: string;
    estUbicacion?: string;
    estTipoEstacion?: string;
    estServicios?: string[];
    estTipoConsumo?: string;
    estHorariosServicio?: string[];

    //Form Step 02 - Caracteristicas de la estación (Prefijo?: caract)
    caractTipoIsla?: string;
    caractIluminacionNta?: string;
    caractSenalesHorizontales?: string[];
    caractSenalesVerticales?: string[];
    caractTipoPavimento?: string;
    caractDelimitacion?: string[];
    caractEstablecimientoMecanico?: string;
    caractDistanciaMecanico?:number;
    caractMultitudinario?: string;

    //Form Step 03 - EMR - Componentes (Prefijo?: emrc)
    emrcInfraestructura?: string;
    emrcMaleza?: string;
    emrcPinturaNta?: string;
    emrcAccesibilidad?: string;
    emrcCorrosion?: string;
    emrcDiametroEntrada?: string;
    emrcDiametroSalida?: string;
    emrcSenalizaciones?: string[];

    //Form Step 04 - EMR - Otros componentes (Prefijo?: emroc)
    emrocExistenciaValvulaBloqueo?: boolean;
    emrocModeloValvulaBloqueo?: string;
    emrocOperativoValvulaBloqueo?: string;
    emrocExistenciaValvulaServicio?: boolean;
    emrocModeloValvulaServicio?: string;
    emrocOperativoValvulaServicio?: string;
    emrocExistenciaReguladorFlujo?: boolean;
    emrocModeloReguladorFlujo?: string;
    emrocOperativoReguladorFlujo?: string;
    emrocExistenciaManometro?: boolean;
    emrocModeloManometro?: string;
    emrocOperativoManometro?: string;
    emrocExistenciaTrampaSolido?: boolean;
    emrocModeloTrampaSolido?: string;
    emrocOperativoTrampaSolido?: string;
    emrocExistenciaBotellasOdorizante?: boolean;
    emrocModeloBotellasOdorizante?: string;
    emrocOperativoBotellasOdorizante?: string;

    //Form Step 05 - Área de compresión (Prefijo?: acomp)
    acompValvulaAlivio?:string;
    acompValvulaVenteo?:string;
    acompUltimaCalibracion?:Date;
    acompVentilacion?: string;
    acompLimpiezaAreaCompresor?: string;

    // Form Step 06 - Panel del control (Prefijo?: pctrl)
    pctrlCilindroAlmacenamiento?:number;
    pctrlTuberiaDescarga?:number;
    pctrlCompresion?:number;

    // Form Step 07 - Cilindros de almacenamiento (Prefijo?: calm)
    calmAccesoValvulaCierre?: string;
    calmConexionDrenaje?: string;
    calmInterconexionesAceroInoxidable?: string;
    calmUbicacionCilindrosNta?: string;
    calmUltimaRevision?:Date;

    // Form Step 08 - Área de dispensadores o surtidores (Prefijo?: adisp)
    adispSurtidorActivo?: string;
    adispBaseConcreto?: string;
    adispDemarcacionesAreaRecarga?: string;
    adispManguerasOperativas?: string;
    adispManguerasCorroidas?: string;
    adispCantidadMangueras?:number;
    adispDispositivoEngancheNta?: string;
    adispAcopleBreakAwayNta?: string;
    adispDisenoCompatibleVehiculos?: string;
    adispMedidorMasico?: string;
    adispPantallaOperativa?: string;
    adispScvInstalado?: string;
    adispScvOperativo?: string;
    adispUltimoMtto?: Date;
    adispSenalizacionesVisiblesIslas?: string;
    adispSenalizacionesVisiblesIslasNta?: string;

    // Form Step 09 - Sistemas de seguridad (Prefijo?: sisseg)
    sissegSistemaAlarmaOperativo?: string;
    sissegExtintores?: string;
    sissegExtintoresVencidos?: Date;
    sissegPersonalCertificado?: string;
    sissegPersonalNta?: string;

    // Form Step 11 - Obervaciones y Recomendaciones (Prefijo?: oyr)
    oyrObservaciones?: string;
    oyrRecomendaciones?: string;

    // constructor() {
    //     super()
    // }
}