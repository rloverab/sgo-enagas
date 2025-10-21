import { Status } from "../enums/status";

export class Step {    
    constructor(
        public current?: string,
        public description?: string,
        public role?: string,
        public next?: string
    ){}

     toString(): string {
        return `Actual: ${this.current}. Descripción: ${this.description}. Rol: ${this.role}`;
     }
}