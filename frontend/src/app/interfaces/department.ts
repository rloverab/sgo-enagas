import { Position } from "./position";

export interface Department {
    id?: string;
    acronym?: string;
    name?: string;
    positions?: Position[];
}