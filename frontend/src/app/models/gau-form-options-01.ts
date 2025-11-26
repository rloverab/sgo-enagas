import { BaseObject } from "../interfaces/base-object";
import { Estado } from "./estado";

/**
 * Contiene las opciones disponibles de los items de selección simple o múltiple del formulario de Prueba de Hermeticidad a Sistemas de Tuberías de Líneas Internas.
 * @class
 */
export class GauFormOptions01 implements BaseObject {
    constructor(
        public estados: Estado[]
    ){
        // super()
    }
}