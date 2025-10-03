import { Municipio } from "./municipio";

export class Estado {
    constructor(
        public id: string,
        public nombre: string,
        public municipios: Municipio[]
    ){}
    
    toString(): string {
        return this.nombre
    }
}