import { Sex } from "../enums/sex";

// Usuario
export interface User {
    _id: string,
    firstName: string,
    secondName?: string,
    firstSurname: string,
    secondSurname?: string,
    idDocument: string,
    sex: Sex,
    birthDate?: Date,
    email: string,
    positionId: string,
    is_active: boolean
}

// Departamento u oficina
export interface Department {
    _id: string,
    name: string,
    code: string
}

// Función o cargo
export interface Position {
    _id: string,
    title: string,
    departmentId: string,
    permissions: string[]
}

