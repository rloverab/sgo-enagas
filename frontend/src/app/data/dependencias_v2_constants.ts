import { Department } from '../interfaces/deparment';

export const DEPENDENCIAS: Department[] = [
    
    {
        id: "dep:p",        
        acronym: "P",
        name: "Presidencia",
        positions: []
    },
    {
        id: "dep:vp",
        acronym: "VP",
        name: "Vicepresidencia",
        positions: []
    },
    {
        id: "dep:oal",
        acronym: "OAL",
        name: "Oficina de Asistencia Legal",
        positions: []
    },
    {
        id: "dep:se",
        acronym: "SE",
        name: "Secretaría Ejecutiva",
        positions: []
    },
    {
        id: "dep:oas",
        acronym: "OAS",
        name: "Oficina de Administración y Servicios",
        positions: []
    },
    {
        id: "dep:uas",
        acronym: "OAS",
        name: "Unidad de Administración y Servicios",
        positions: []
    },
    {
        id: "dep:uf",
        acronym: "UF",
        name: "Unidad de Finanzas",
        positions: []
    },
    {
        id: "dep:urh",
        acronym: "URH",
        name: "Unidad de Recursos Humanos",
        positions: []
    },
    {
        id: "dep:us",
        acronym: "US",
        name: "Unidad de Sistemas",
        positions: []
    },
    {
        id: "dep:cpp",
        acronym: "CPP",
        name: "Coordinación de Planes y Presupuesto",
        positions: []
    },
    {
        id: "dep:cap",
        acronym: "CAP",
        name: "Coordinación de Asuntos Públicos",
        positions: []
    },
    {
        id: "dep:cac",
        acronym: "CAC",
        name: "Coordinación de Archivo Central",
        positions: []
    },
    {
        id: "dep:go",
        acronym: "GO",
        name: "Gerencia de Operaciones",
        positions: [
            {
                place: 100,
                title: "Gerente"                
            },
            {
                place: 200,
                title: "Supervisor(a)"
            },
            {
                place: 300,
                title: "Técnico"
            }
        ]
    },
    {
        id: "dep:ge",
        acronym: "GE",
        name: "Gerencia de Economía",
        positions: []
    },
    {
        id: "dep:gau",
        acronym: "GAU",
        name: "Gerencia de Atención a Usuarios",
        positions: [
            {
                place: 100,
                title: "Gerente"                
            },
            {
                place: 200,
                title: "Supervisor(a)"
            },
            {
                place: 300,
                title: "Técnico"
            }
        ]
    }
]
