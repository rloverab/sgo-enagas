import { Department } from '../interfaces/deparment';

export const DEPENDENCIAS: Department[] = [
    
    {
        id: "dep:p",        
        acronym: "P",
        name: "Presidencia",
        positions: [
            {
                place: 100,
                title: "Presidente(a)"
            },
            {
                place: 200,
                title: "Director(a)"
            },
            {
                place: 300,
                title: "Asistente Ejecutivo(a)"
            },
            {
                place: 400,
                title: "Secretaría Ejecutiva"
            },
            {
                place: 500,
                title: "Chofer"
            },
            {
                place: 600,
                title: "Vigilante"
            }
        ]
    },
    {
        id: "dep:vp",
        acronym: "VP",
        name: "Vicepresidencia",
        positions: [
            {
                place: 100,
                title: "Vicepresidente(a)"
            },
            {
                place: 200,
                title: "Secretaria Ejecutiva"
            }
        ]
    },
    {
        id: "dep:oal",
        acronym: "OAL",
        name: "Oficina de Asistencia Legal",
        positions: [
            {
                place: 100,
                title: "Asistente Legal"
            },
            {
                place: 200,
                title: "Analista de Casos Legales"
            }
        ]
    },
    {
        id: "dep:se",
        acronym: "SE",
        name: "Secretaría Ejecutiva",
        positions: [
            {
                place: 100,
                title: "Coordinador(a) de Archivo Central"
            },
            {
                place: 200,
                title: "Supervisor(a) de Archivo Central"
            }
        ]
    },
    {
        id: "dep:uas",
        acronym: "OAS",
        name: "Unidad de Administración y Servicios",
        positions: [
            {
                place: 100,
                title: "Jefe(a) de Administración y Servicios",
            },
            {
                place: 200,
                title: "Coordinador(a) de Administración y Servicios"
            },
            {
                place: 300,
                title: "Coordinador(a) de Finanzas"
            },
            {
                place: 400,
                title: "Supervisor(a) de Obreros"
            },
            {
                place: 500,
                title: "Supervisor(a) de Obreros"
            },
            {
                place: 600,
                title: "Asistente de Analista"
            },
            {
                place: 700,
                title: "Mensajero"
            }
        ]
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
        positions: [
            {
                place: 100,
                title: "Supervisor(a) de Recursos Humanos"
            },
            {
                place: 200,
                title: "Analista de Empleo"
            },
            {
                place: 300,
                title: "Asistente de Analista"
            }
        ]
    },
    {
        id: "dep:us",
        acronym: "US",
        name: "Unidad de Sistemas",
        positions: [
            {
                place: 100,
                title: "Coordinador(a) de Sistemas"
            },
            {
                place: 200,
                title: "Supervisor(a) de Sistemas"
            },
            {
                place: 300,
                title: "Analista de Sistemas"
            },
            {
                place: 400,
                title: "Asistente de Analista de Sistemas"
            }
        ]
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
