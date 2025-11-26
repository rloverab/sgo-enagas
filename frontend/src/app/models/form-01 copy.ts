import { BaseObject } from "../interfaces/base-object";

export class Form01 extends BaseObject {
    //Documento (Prefijo: doc)
    public docYear: number = 0;
    public docMonth: number = 0;
    public docId: number = 0
    
    //Form Step 01 - Datos de la estación (Prefijo: est)
    public estNombre: string = "";
    public estRif: string = ""
    public estEstado: string = ""
    public estMunicipio: string = ""
    public estParroquia: string = ""
    public estDireccion: string = ""
    public estUbicacion: string = ""
    public estTipoEstacion: string = ""
    public estServicios: string[] = []
    public estTipoConsumo: string = ""
    public estHorariosServicio: string[] = []

    //Form Step 02 - Caracteristicas de la estación (Prefijo: caract)
    public caractTipoIsla: string = ""
    public caractIluminacionNta: string = ""
    public caractSenalesHorizontales: string[] = []
    public caractSenalesVerticales: string[] = []        
    public caractTipoPavimento: string = ""
    public caractDelimitacion: string[] = []
    public caractEstablecimientoMecanico: string = ""
    public caractDistanciaMecanico:number = 0;
    public caractMultitudinario: string = ""

    //Form Step 03 - EMR - Componentes (Prefijo: emrc)
    public emrcInfraestructura: string = ""
    public emrcMaleza: string = ""
    public emrcPinturaNta: string = ""
    public emrcAccesibilidad: string = ""
    public emrcCorrosion: string = ""
    public emrcDiametroEntrada: string = ""
    public emrcDiametroSalida: string = ""
    public emrcSenalizaciones: string[] = []

    //Form Step 04 - EMR - Otros componentes (Prefijo: emroc)
    public emrocExistenciaValvulaBloqueo: boolean = false
    public emrocModeloValvulaBloqueo: string = ""
    public emrocOperativoValvulaBloqueo: string = ""
    public emrocExistenciaValvulaServicio: boolean = false
    public emrocModeloValvulaServicio: string = ""
    public emrocOperativoValvulaServicio: string = ""
    public emrocExistenciaReguladorFlujo: boolean = false
    public emrocModeloReguladorFlujo: string = ""
    public emrocOperativoReguladorFlujo: string = ""
    public emrocExistenciaManometro: boolean = false
    public emrocModeloManometro: string = ""
    public emrocOperativoManometro: string = ""
    public emrocExistenciaTrampaSolido: boolean = false
    public emrocModeloTrampaSolido: string = ""
    public emrocOperativoTrampaSolido: string = ""
    public emrocExistenciaBotellasOdorizante: boolean = false
    public emrocModeloBotellasOdorizante: string = ""
    public emrocOperativoBotellasOdorizante: string = ""

    //Form Step 05 - Área de compresión (Prefijo: acomp)
    public acompValvulaAlivio:string = ''
    public acompValvulaVenteo:string = ''
    public acompUltimaCalibracion: string = ''
    // public acompTuberiaDescarga:number = 0;
    // public ultima_calibración_tuberia: Date | undefined;
    // public acompInterruptoresPresion: string = ""
    // public acompSistemaLiquidoCondensados: string = ""
    public acompVentilacion: string = ""
    public acompLimpiezaAreaCompresor: string = ""
    // public acompDispositivoDescargaPresion: string = ""

    // Form Step 06 - Panel del control (Prefijo: pctrl)
    public pctrlCilindroAlmacenamiento:number = 0;
    public pctrlTuberiaDescarga:number = 0;
    // public pctrlSistemaLubricacion:number = 0;
    // public pctrlSuccion:number = 0;
    public pctrlCompresion:number = 0;    

    // Form Step 07 - Cilindros de almacenamiento (Prefijo: calm)
    // public calmDispositivoAlivio:number = 0;
    public calmAccesoValvulaCierre: string = ""
    public calmConexionDrenaje: string = ""
    public calmInterconexionesAceroInoxidable: string = ""
    // public calmPresionTrabajoCilindros: string = ""
    public calmUbicacionCilindrosNta: string = ""
    // public calmSeparacionCilindros: string = ""
    // ultimaRevision: Date = new Date()

    // Form Step 08 - Área de dispensadores o surtidores (Prefijo: adisp)
    public adispSurtidorActivo: string = ""
    public adispBaseConcreto: string = ""
    public adispDemarcacionesAreaRecarga: string = ""
    public adispManguerasOperativas: string = ""
    public adispManguerasCorroidas: string = ""
    public adispCantidadMangueras:number = 0;
    // public adispLongitud:number = 0;
    // public adispSiglasVisibles: string = ""
    // public adispValoresPresionVisibles: string = ""
    public adispDispositivoEngancheNta: string = ""
    public adispAcopleBreakAwayNta: string = ""
    // public adispAcopleBreakAwayConectado: string = ""
    public adispDisenoCompatibleVehiculos: string = ""
    // public adispDispositivoDescargaSeguro: string = ""
    public adispMedidorMasico: string = ""
    public adispPantallaOperativa: string = ""
    // public adispPantallaClaraNitida: string = ""
    public adispScvInstalado: string = ""
    public adispScvOperativo: string = ""
    // ultimoMtto: Date = new Date();
    public adispSenalizacionesVisiblesIslas: string = ""
    public adispSenalizacionesVisiblesIslasNta: string = ""

    // Form Step 09 - Sistemas de seguridad (Prefijo: sisseg)
    public sissegSistemaAlarmaOperativo: string = ""
    public sissegExtintores: string = ""
    public sissegExtintoresVencidos: string = ""
    public sissegPersonalCertificado: string = ""
    public sissegPersonalNta: string = ""

    // Form Step 11 - Obervaciones y Recomendaciones (Prefijo: oyr)
    public oyrObservaciones: string = ""
    public oyrRecomendaciones: string = ""

    constructor() {
        super()
    }
}