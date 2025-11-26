import { BaseObject } from "../interfaces/base-object";
import { Estado } from "./estado";
import { KeyValue } from "./key-value";
import { OtroComponente } from "./otro-componente";

/**
 * Contiene las opciones disponibles de los items de selección simple o múltiple del formulario de Inspección Técnica de Estación GNV.
 * @class
 */
export class GoFormOptions01 implements BaseObject{        
    constructor(
        public estados: Estado[],
        public si_no: KeyValue[],
        public accesos: KeyValue[],
        public horarios_trabajo: KeyValue[],
        public servicios: KeyValue[],
        public senales_horizontales: KeyValue[],
        public senales_verticales: KeyValue[],
        public ubicaciones: KeyValue[],
        public tipos_estacion: KeyValue[],
        public tipos_isla: KeyValue[],
        public tipos_pavimento: KeyValue[],
        public validaciones: KeyValue[],
        public delimitaciones_perimetrales: KeyValue[],
        public infraestructuras: KeyValue[],
        public malezas: KeyValue[],
        public estados_pintura: KeyValue[],
        public diametros_tuberias: KeyValue[],
        public otros_componentes: OtroComponente[],
        public existencia_condiciones: KeyValue[],
        public limpieza_area_compresor: KeyValue[],
        public dispositivos_descarga_presion: KeyValue[],
        public senales_panel_control: KeyValue[],
        public condiciones_demarcaciones: KeyValue[],
        public cuantificadores: KeyValue[],
        public cuantificadores_2: KeyValue[],
    ){
        // super()
    }
}
