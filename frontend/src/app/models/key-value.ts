import { BaseObject } from "../interfaces/base-object";

export class KeyValue implements BaseObject{
    constructor(
        public id: string,
        public key: string,
        public value: string
    ){
        // super()
    }
}