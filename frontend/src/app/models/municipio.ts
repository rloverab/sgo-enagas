import { Parroquia } from "./parroquia";

export class Municipio {
    constructor(
        public id: string,
        public nombre: string,
        public parroquias: Parroquia[]
    ){}

    toString(): string {
        return this.nombre
    }
}