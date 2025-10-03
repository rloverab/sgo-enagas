import { BaseObject } from "./base-object";

export class KeyValue extends BaseObject{
    constructor(
        public id: string,
        public key: string,
        public value: string
    ){
        super()
    }
}