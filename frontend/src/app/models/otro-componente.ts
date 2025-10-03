import { KeyValueType } from "./key-value-type";

export class OtroComponente {
    constructor(
        public id: number,
        public item: string,
        public fields: KeyValueType[]
    ){}
}