import { Type } from "../models/type";

export interface Metadata{
    id?: string;
    office?: Type;
    type?: Type;
    year?: number;
    month?: number;
    seqId?: number;
    descrip?: string;
}