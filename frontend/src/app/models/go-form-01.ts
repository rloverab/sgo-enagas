import { BaseForm } from "./base-form";
// import { BaseObject } from "./base-object";

// export class GoForm01 extends BaseObject {
export class GoForm01 extends BaseForm {
    //Documento (Prefijo: doc)
    // public docYear: number = 0;
    // public docMonth: number = 0;
    // public docId: number = 0
    
    //Form Step 01 - Datos de la estación (Prefijo: est)
    public estNombre: string | null = null;
    public estRif: string | null = null;
    public estEstado: string | null = null;
    public estMunicipio: string | null = null;
    public estParroquia: string | null = null;
    public estDireccion: string | null = null;
    public estUbicacion: string | null = null;
    public estTipoEstacion: string | null = null;
    public estServicios: string[] | null = null;
    public estTipoConsumo: string | null = null;
    public estHorariosServicio: string[] | null = null;

    //Form Step 02 - Caracteristicas de la estación (Prefijo: caract)
    public caractTipoIsla: string | null = null;
    public caractIluminacionNta: string | null = null;
    public caractSenalesHorizontales: string[] | null = null;
    public caractSenalesVerticales: string[] | null = null;
    public caractTipoPavimento: string | null = null;
    public caractDelimitacion: string[] | null = null;
    public caractEstablecimientoMecanico: string | null = null;
    public caractDistanciaMecanico:number | null = null;
    public caractMultitudinario: string | null = null;

    //Form Step 03 - EMR - Componentes (Prefijo: emrc)
    public emrcInfraestructura: string | null = null;
    public emrcMaleza: string | null = null;
    public emrcPinturaNta: string | null = null;
    public emrcAccesibilidad: string | null = null;
    public emrcCorrosion: string | null = null;
    public emrcDiametroEntrada: string | null = null;
    public emrcDiametroSalida: string | null = null;
    public emrcSenalizaciones: string[] | null = null;

    //Form Step 04 - EMR - Otros componentes (Prefijo: emroc)
    public emrocExistenciaValvulaBloqueo: boolean | null = null;
    public emrocModeloValvulaBloqueo: string | null = null;
    public emrocOperativoValvulaBloqueo: string | null = null;
    public emrocExistenciaValvulaServicio: boolean | null = null;
    public emrocModeloValvulaServicio: string | null = null;
    public emrocOperativoValvulaServicio: string | null = null;
    public emrocExistenciaReguladorFlujo: boolean | null = null;
    public emrocModeloReguladorFlujo: string | null = null;
    public emrocOperativoReguladorFlujo: string | null = null;
    public emrocExistenciaManometro: boolean | null = null;
    public emrocModeloManometro: string | null = null;
    public emrocOperativoManometro: string | null = null;
    public emrocExistenciaTrampaSolido: boolean | null = null;
    public emrocModeloTrampaSolido: string | null = null;
    public emrocOperativoTrampaSolido: string | null = null;
    public emrocExistenciaBotellasOdorizante: boolean | null = null;
    public emrocModeloBotellasOdorizante: string | null = null;
    public emrocOperativoBotellasOdorizante: string | null = null;

    //Form Step 05 - Área de compresión (Prefijo: acomp)
    public acompValvulaAlivio:string | null = null;
    public acompValvulaVenteo:string | null = null;
    public acompUltimaCalibracion:Date | null = null;
    public acompVentilacion: string | null = null;
    public acompLimpiezaAreaCompresor: string | null = null;

    // Form Step 06 - Panel del control (Prefijo: pctrl)
    public pctrlCilindroAlmacenamiento:number | null = null;
    public pctrlTuberiaDescarga:number | null = null;
    public pctrlCompresion:number | null = null;

    // Form Step 07 - Cilindros de almacenamiento (Prefijo: calm)
    public calmAccesoValvulaCierre: string | null = null;
    public calmConexionDrenaje: string | null = null;
    public calmInterconexionesAceroInoxidable: string | null = null;
    public calmUbicacionCilindrosNta: string | null = null;
    public calmUltimaRevision:Date | null = null;

    // Form Step 08 - Área de dispensadores o surtidores (Prefijo: adisp)
    public adispSurtidorActivo: string | null = null;
    public adispBaseConcreto: string | null = null;
    public adispDemarcacionesAreaRecarga: string | null = null;
    public adispManguerasOperativas: string | null = null;
    public adispManguerasCorroidas: string | null = null;
    public adispCantidadMangueras:number | null = null;
    public adispDispositivoEngancheNta: string | null = null;
    public adispAcopleBreakAwayNta: string | null = null;
    public adispDisenoCompatibleVehiculos: string | null = null;
    public adispMedidorMasico: string | null = null;
    public adispPantallaOperativa: string | null = null;
    public adispScvInstalado: string | null = null;
    public adispScvOperativo: string | null = null;
    public adispUltimoMtto: Date | null = null;
    public adispSenalizacionesVisiblesIslas: string | null = null;
    public adispSenalizacionesVisiblesIslasNta: string | null = null;

    // Form Step 09 - Sistemas de seguridad (Prefijo: sisseg)
    public sissegSistemaAlarmaOperativo: string | null = null;
    public sissegExtintores: string | null = null;
    public sissegExtintoresVencidos: Date | null = null;
    public sissegPersonalCertificado: string | null = null;
    public sissegPersonalNta: string | null = null;

    // Form Step 11 - Obervaciones y Recomendaciones (Prefijo: oyr)
    public oyrObservaciones: string | null = null;
    public oyrRecomendaciones: string | null = null;

    constructor() {
        super()
    }
}