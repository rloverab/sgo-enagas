import { BaseObject } from "../models/base-object";

export interface BaseDocument extends BaseObject {
    //Documento (Prefijo: couchDb)
    _id?: string;
    _rev?: string;
}