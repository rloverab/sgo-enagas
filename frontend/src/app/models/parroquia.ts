export class Parroquia {
    constructor(
        public id: string,
        public nombre: string
    ){}

    toString(): string {
        return this.nombre
    }
}