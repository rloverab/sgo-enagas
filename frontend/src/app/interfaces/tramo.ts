import { KeyValue } from "../models/key-value";
import { Item } from "./item";
import { PsiTime } from "./psu-time";

export interface Tramo {
    tramo?: number,
    protocolos?: KeyValue[],
    descripcion?: string,
    especificaciones?: string,    
    lecturas?: PsiTime[],
    variaciones?: number[],
    observaciones?: string[],
    recomendaciones?: Item[]
}