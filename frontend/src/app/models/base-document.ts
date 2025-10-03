import { BaseObject } from "./base-object";

export class BaseDocument extends BaseObject {
    //Documento (Prefijo: couchDb)
    public _id?: string;
    public _rev?: string;
}