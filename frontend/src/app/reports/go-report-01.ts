import { ReportBase } from "./report-base";
import * as pdfMake from "pdfmake/build/pdfmake.min";
import { TCreatedPdf } from "pdfmake/build/pdfmake.min";
import * as pdfFonts from 'pdfmake/build/vfs_fonts';
import { TDocumentDefinitions } from 'pdfmake/interfaces';
import { IReportBuilder } from "./i-report-builder";
import { GoForm01 } from "../interfaces/go-form-01";

(<any>pdfMake).addVirtualFileSystem(pdfFonts);

export class GoReport01 extends ReportBase implements IReportBuilder {

    public async createPdf(form: GoForm01): Promise<TCreatedPdf | undefined | any> {
        let imageNotFound: string = ''
        let cabecera: string = '';
        let emblema: string = '';
        let figura01: string = '';
        const data = [
            { asistente: 'Nombre Apellido 1', institucion: 'Institucion 1', telefono: '(0000) 000.00.00', email: 'nombre.apellido1@enagas.go.ve' },
            { asistente: 'Nombre Apellido 2', institucion: 'Institucion 2', telefono: '(0000) 000.00.00', email: 'nombre.apellido2@enagas.go.ve' },
            { asistente: 'Nombre Apellido 3', institucion: 'Institucion 3', telefono: '(0000) 000.00.00', email: 'nombre.apellido3@enagas.go.ve' },
            { asistente: 'Nombre Apellido 4', institucion: 'Institucion 4', telefono: '(0000) 000.00.00', email: 'nombre.apellido4@enagas.go.ve' },
            { asistente: 'Nombre Apellido 5', institucion: 'Institucion 5', telefono: '(0000) 000.00.00', email: 'nombre.apellido5@enagas.go.ve' },
            { asistente: 'Nombre Apellido 6', institucion: 'Institucion 6', telefono: '(0000) 000.00.00', email: 'nombre.apellido6@enagas.go.ve' },
            { asistente: 'Nombre Apellido 7', institucion: 'Institucion 7', telefono: '(0000) 000.00.00', email: 'nombre.apellido7@enagas.go.ve' },
        ]
        const conclusionesTabla1 = this.getConclusionesTabla1(form)
        const recomendacionesTabla1 = this.getRecomendacionesTabla1(form)
        const conclusionesTabla2 = this.getConclusionesTabla2(form)
        const recomendacionesTabla2 = this.getRecomendacionesTabla2(form)
        const conclusionesTabla3 = this.getConclusionesTabla3(form)
        const recomendacionesTabla3 = this.getRecomendacionesTabla3(form)
        const conclusionesTabla4 = this.getConclusionesTabla4(form)
        const recomendacionesTabla4 = this.getRecomendacionesTabla4(form)
        const conclusionesTabla5 = this.getConclusionesTabla5(form)
        const recomendacionesTabla5 = this.getRecomendacionesTabla5(form)
        const conclusionesTabla6 = this.getConclusionesTabla6(form)
        const recomendacionesTabla6 = this.getRecomendacionesTabla6(form)
        let fecha = new Date();
        let fechaFormateada1 = fecha.toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        let fechaFormateada2 = fecha.toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long'
        });

        fechaFormateada2 = this.startCase(fechaFormateada2).replace(" De ", " ")

        await this.getBase64FromUrl('image-not-found.png')
            .then(result => imageNotFound = result as string)
            .catch(err => {
                console.error(err);
            });

        await this.getBase64FromUrl('banner.png')
            .then(result => cabecera = result as string)
            .catch(err => {
                console.error(err);
                cabecera = imageNotFound
            });

        await this.getBase64FromUrl('go-form-01-emblema.png')
            .then(result => emblema = result as string)
            .catch(err => {
                console.error(err);
                emblema = imageNotFound
            });

        await this.getBase64FromUrl('go-form-01-fig-01.jpg')
            .then(result => figura01 = result as string)
            .catch(err => {
                console.error(err);
                figura01 = imageNotFound
            });

        let dd: TDocumentDefinitions = {
            pageSize: 'LETTER',
            pageMargins: [57, 100, 57, 57],
            header: function (currentPage, pageCount, pageSize) {
                return [
                    { image: 'cabecera', alignment: 'center', width: pageSize.width - 114, marginTop: 35 },
                ]
            },
            footer: function (currentPage, pageCount) {
                return [
                    { text: currentPage > 1 ? currentPage.toString() : fechaFormateada2, alignment: 'center', leadingIndent: 0, fontSize: 10 }
                ]
            },
            content: [
                {
                    text: 'REPÚBLICA BOLIVARIANA DE VENEZUELA\nMINISTERIO DEL PODER POPULAR DE HIDROCARBUROS\nENTE NACIONAL DEL GAS\nSISTEMA DE DISTRIBUCIÓN',
                    fontSize: 12,
                    bold: true,
                    alignment: 'center',
                    leadingIndent: 0,
                    // marginTop: 20
                },
                {
                    image: 'emblema',
                    width: 96,
                    alignment: 'center',
                    marginTop: 40,
                    marginBottom: 40
                },
                {
                    text: `ESTACIÓN DE GAS NATURAL VEHICULAR ${form.estNombre?.toUpperCase()}, UBICADA EN ${form.estDireccion?.toUpperCase()}, MUNICIPIO ${form.estMunicipio?.toUpperCase()}, ${form.estEstado == "Distrito Capital" ? "" : "ESTADO"} ${form.estEstado?.toUpperCase()}`,
                    style: 'titulo'
                },
                {
                    layout: 'noBorders',
                    table: {
                        widths: ['*', 10, '*', 10, '*'],
                        body: [
                            [
                                {
                                    table: {
                                        widths: ['*'],
                                        body: [
                                            [{ text: 'Elaborado por', marginBottom: 40, style: 'firmaRol' }],
                                            [{
                                                text: [
                                                    { text: 'Ing. Nombre1 Apellido1\n', style: 'firmaNombre' },
                                                    { text: 'Ing. Nombre2 Apellido2\n', style: 'firmaNombre' },
                                                    { text: 'Analistas de Casos Técnicos\n', style: 'firmaCargo' },
                                                    { text: 'Gerencia de Operaciones\n', style: 'firmaCargo' }
                                                ]
                                            }]
                                        ]
                                    },
                                    layout: {
                                        hLineWidth: (i, node) => {
                                            return (i === 1) ? 1 : 0;
                                        },
                                        vLineWidth: (i, node) => {
                                            return 0;
                                        }
                                    }
                                },
                                '',
                                {
                                    table: {
                                        widths: ['*'],
                                        body: [
                                            [{ text: 'Revisado por', style: 'firmaRol' }],
                                            [{
                                                text: [
                                                    { text: 'Ing. Nombre3 Apellido3\n', style: 'firmaNombre' },
                                                    { text: 'Gerencia de Operaciones (E)\n', alignment: 'center', bold: true, fontSize: 10 }
                                                ]
                                            }]
                                        ]
                                    },
                                    layout: {
                                        hLineWidth: (i, node) => {
                                            return (i === 1) ? 1 : 0;
                                        },
                                        vLineWidth: (i, node) => {
                                            return 0;
                                        }
                                    }
                                },
                                '',
                                {
                                    table: {
                                        widths: ['*'],
                                        body: [
                                            [{ text: 'Aprobado por', style: 'firmaRol' }],
                                            [{
                                                text: [
                                                    { text: 'Ing. Nombre4 Apellido4\n', style: 'firmaNombre' },
                                                    { text: 'Presidente (E)\n', style: 'firmaCargo' },
                                                    { text: 'Ente Nacional del Gas\n', style: 'firmaCargo' },
                                                ]
                                            }]
                                        ]
                                    },
                                    layout: {
                                        hLineWidth: (i, node) => {
                                            return (i === 1) ? 1 : 0;
                                        },
                                        vLineWidth: (i, node) => {
                                            return 0;
                                        }
                                    }
                                },
                            ]
                        ]
                    },
                    marginTop: 180
                },
                {
                    toc: {
                        title: { text: 'ÍNDICE', style: 'titulo' },
                        numberStyle: { bold: true },
                        textStyle: {
                            lineHeight: 1.5,
                        }
                    },
                    pageBreak: 'before'
                },
                {
                    text: 'INTRODUCCIÓN',
                    style: 'titulo',
                    tocItem: true,
                    tocMargin: [0, 0, 0, 0],
                    pageBreak: 'before'
                },
                {
                    text: 'El Ente Nacional del Gas (ENAGAS) cumple las funciones de promover y supervisar el desarrollo de las actividades de transporte, almacenamiento, distribución y comercialización del gas metano, establecidas en el artículo 37 de la Ley Orgánica de Hidrocarburos Gaseosos (L.O.H.G), dentro del orden de sus funciones, también verifica el cumplimiento de lo establecido en la Resolución 014- 2008 de GNV.',
                    style: 'parrafo'
                },
                {
                    text: `En virtud de lo establecido en el artículo 37 de la L.O.H.G, el día ${fechaFormateada1} se efectuó una inspección técnica a la estación de Gas Natural Vehicular ${this.startCase(form.estNombre)} ubicada en ${this.startCase(form.estDireccion)}, municipio ${form.estMunicipio} del ${form.estEstado == "Distrito Capital" ? "" : "estado"} ${form.estEstado}, para conocer las condiciones operativas de los componentes del sistema de GNV, iniciando desde la estación de medición y regulación (EMR), equipos de compresión, cilindros de almacenamiento de GNV, equipos surtidores y sistema de seguridad. Igualmente, se constató la existencia del Sistema de Conteo Vehicular (SCV) con la finalidad de registrar los vehículos que son despachados, para acelerar el cobro de la tarifa de GNV establecida en la gaceta oficial N° 42.702 año 2023.`,
                    style: 'parrafo'
                },
                {
                    text: `Actualmente PDVSA GAS de la mano con la gerencia de AUTOGAS siguen invirtiendo recursos económicos y humanos, para sumar avances en materia gasífera, en las estaciones de GNV en el territorio nacional, con la finalidad de mejorar el servicio de gas, la atención a los usuarios, generando al mismo tiempo ingresos a la nación.`,
                    style: 'parrafo'
                },
                {
                    text: 'OBJETIVO GENERAL',
                    style: 'titulo',
                    tocItem: true,
                    tocMargin: [0, 0, 0, 0],
                    pageBreak: 'before'
                },
                {
                    text: `Realizar una inspección técnica a la estación de GNV ${this.startCase(form.estNombre)} ubicada en ${this.startCase(form.estDireccion)} en el ${form.estEstado == "Distrito Capital" ? "" : "estado"} ${form.estEstado} para conocer las condiciones técnicas y operativas de los componentes del sistema de GNV, incluyendo el nuevo sistema de conteo vehicular de GNV.`,
                    style: 'parrafo'
                },
                {
                    text: 'DATOS DEL PERSONAL TÉCNICO',
                    style: 'titulo',
                    tocItem: true,
                    tocMargin: [0, 0, 0, 0]
                },
                {
                    table: {
                        widths: ['*', '*', 'auto', 'auto'],
                        headerRows: 1,
                        body: [
                            [
                                { text: 'Asistencia', bold: true },
                                { text: 'Institución', bold: true },
                                { text: 'N° Telefónico', bold: true },
                                { text: 'Correo Electrónico', bold: true },
                            ],
                            ...data.map(row => [row.asistente, row.institucion, row.telefono, { text: row.email }])
                        ]
                    },
                    layout: 'lightHorizontalLines',
                    marginTop: 10,
                    marginBottom: 10
                },
                {
                    text: 'DATOS TÉCNICOS DE LA ESTACIÓN',
                    style: 'titulo',
                    tocItem: true
                },
                {
                    text: 'Esquema General de la Estación de GNV',
                    style: 'subtitulo',
                    tocItem: true,
                    tocMargin: [20, 0, 0, 0]
                },
                {
                    text: 'La Figura Nº1 representa gráficamente todo el proceso del gas desde la tubería matriz hasta la estación de llenado. En la tubería Matriz la presión de entrada del gas que se registra debe estar entre 200-250 PSI, seguidamente sigue su recorrido por toda la tubería, también conocida como ramal hasta llegar a la EMR o estación de medición y regulación para regular la presión de 250-150 PSI antes de entrar al compresor, una vez que ingresa al compresor el gas se descarga a una presión de 3000 PSI. El gas que sale es almacenado en cilindros especiales para GNV. Posteriormente es aprovechado en las estaciones de gas o puntos de expendio GNV. Es importante mencionar que los parámetros para la regulación de presión y el funcionamiento del sistema GNV tienen soporte en la R 014-2008, resolución del gas natural emitida por el Ministerio del Poder Popular de Petróleo de la República Bolivariana de Venezuela.',
                    style: 'parrafo'
                },
                {
                    stack: [
                        {
                            image: 'figura01',
                            width: 300,
                            alignment: 'center'
                        },
                        {
                            text: [
                                { text: 'Figura Nº1: ', bold: true, italics: true },
                                { text: 'Esquema del proceso completo de GNV a través de Gasoductos. (Fuente: MINPET)', bold: true }
                            ],
                            alignment: 'center',
                        }
                    ],
                    unbreakable: true
                },
                {
                    text: 'RESUMEN DE LOS COMPONENTES DEL SISTEMA DE GNV DE LA ESTACION',
                    pageOrientation: 'landscape',
                    tocItem: true,
                    pageBreak: 'before',
                    style: 'titulo'
                },
                {
                    text: 'Estación de Medición y Regulación (EMR)',
                    tocItem: true,
                    tocMargin: [20, 0, 0, 0],
                    style: 'subtitulo'
                },
                {
                    stack: [
                        {
                            text: [
                                { text: 'Tabla Nº 1: ', bold: true, italics: true },
                                { text: 'Condiciones físicas y operativas de la EMR (Parte I)' }
                            ],
                            alignment: 'left',
                        },
                        {
                            table: {
                                widths: ['auto', 'auto', '*', 'auto', '*', '*'],
                                headerRows: 1,
                                body: [
                                    [
                                        { text: 'Infraestructura', style: 'celdaCabecera' },
                                        { text: 'Maleza', style: 'celdaCabecera' },
                                        { text: 'Avisos de Seguridad', style: 'celdaCabecera' },
                                        { text: 'Iluminación', style: 'celdaCabecera' },
                                        { text: 'Resguardo Perimetral', style: 'celdaCabecera' },
                                        { text: 'Facilidad de Acceso', style: 'celdaCabecera' },
                                    ],
                                    [
                                        { text: form.emrcInfraestructura, style: 'celda' },
                                        { text: form.emrcMaleza, style: 'celda' },
                                        { text: '-', style: 'celda' },
                                        { text: form.caractIluminacionNta, style: 'celda' },
                                        { text: form.caractDelimitacion && form.caractDelimitacion.length > 0 ? "Si" : "No", style: 'celda' },
                                        { text: form.emrcAccesibilidad, style: 'celda' },
                                    ],
                                    [{ text: 'Conclusiones', colSpan: 6, style: 'celdaCabecera' }, {}, {}, {}, {}, {}],
                                    [{
                                        ul: [
                                            ...conclusionesTabla1.map(row => { return { text: row, style: 'lista' } })
                                        ],
                                        colSpan: 6
                                    },
                                    {}, {}, {}, {}, {}
                                    ],
                                    [{ text: 'Recomendaciones', colSpan: 6, style: 'celdaCabecera' }, {}, {}, {}, {}, {}],
                                    [{
                                        ul: [
                                            ...recomendacionesTabla1.map(row => { return { text: row, style: 'lista' } })
                                        ],
                                        colSpan: 6
                                    },
                                    {}, {}, {}, {}, {}
                                    ],
                                ]
                            }
                        }
                    ],
                    unbreakable: true,
                    marginTop: 10,
                    marginBottom: 10
                },
                {
                    stack: [
                        {
                            text: [
                                { text: 'Tabla Nº 2: ', bold: true, italics: true },
                                { text: 'Condiciones físicas y operativas de la EMR (Parte II)' }
                            ],
                            alignment: 'left',
                        },
                        {
                            table: {
                                widths: ['auto', 'auto', 'auto', '*', 'auto', '*', '*', '*', '*', '*'],
                                headerRows: 1,
                                body: [
                                    [
                                        { text: 'Revestimiento', style: 'celdaCabecera' },
                                        { text: 'Tubería de entrada', style: 'celdaCabecera' },
                                        { text: 'Tubería de salida', style: 'celdaCabecera' },
                                        { text: 'Regulador', style: 'celdaCabecera' },
                                        { text: 'Medidor de Flujo', style: 'celdaCabecera' },
                                        { text: 'Manómetro de Entrada', style: 'celdaCabecera' },
                                        { text: 'PE (PSIG)', style: 'celdaCabecera' },
                                        { text: 'Manómetro de Salida', style: 'celdaCabecera' },
                                        { text: 'PS (PSIG)', style: 'celdaCabecera' },
                                        { text: 'Vol. Odorizante (GLS)', style: 'celdaCabecera' },
                                    ],
                                    [
                                        { text: form.emrcPinturaNta, style: 'celda' },
                                        { text: form.emrcDiametroEntrada, style: 'celda' },
                                        { text: form.emrcDiametroSalida, style: 'celda' },
                                        { text: '-', style: 'celda' },
                                        { text: '-', style: 'celda' },
                                        { text: '-', style: 'celda' },
                                        { text: '-', style: 'celda' },
                                        { text: '-', style: 'celda' },
                                        { text: '-', style: 'celda' },
                                        { text: '-', style: 'celda' },
                                    ],
                                    [{ text: 'Conclusiones', colSpan: 10, style: 'celdaCabecera' }, {}, {}, {}, {}, {}, {}, {}, {}, {}],
                                    [{
                                        ul: [
                                            ...conclusionesTabla2.map(row => { return { text: row, style: 'lista' } })
                                        ],
                                        colSpan: 10
                                    },
                                    {}, {}, {}, {}, {}, {}, {}, {}, {}
                                    ],
                                    [{ text: 'Recomendaciones', colSpan: 10, style: 'celdaCabecera' }, {}, {}, {}, {}, {}, {}, {}, {}, {}],
                                    [{
                                        ul: [
                                            ...recomendacionesTabla2.map(row => { return { text: row, style: 'lista' } })
                                        ],
                                        colSpan: 10
                                    },
                                    {}, {}, {}, {}, {}, {}, {}, {}, {}
                                    ],]
                            }
                        }
                    ],
                    unbreakable: true,
                    marginTop: 10,
                    marginBottom: 10,
                    pageBreak: "before"
                },
                {
                    text: 'Área de Compresor y Cilindros de Almacenamiento',
                    style: 'subtitulo',
                    tocItem: true,
                    tocMargin: [20, 0, 0, 0],
                    pageBreak: "before"
                },
                {
                    stack: [
                        {
                            text: [
                                { text: 'Tabla Nº 3: ', bold: true, italics: true },
                                { text: 'Condiciones Operativas del Compresor.' }
                            ],
                            alignment: 'left',
                        },
                        {
                            table: {
                                widths: ['auto', 'auto', 'auto', '*', 'auto', 'auto'],
                                headerRows: 1,
                                body: [
                                    [
                                        { text: 'Nivel de operatividad', style: 'celdaCabecera' },
                                        { text: 'Fugas de gas', style: 'celdaCabecera' },
                                        { text: 'Nivel de aceite', style: 'celdaCabecera' },
                                        { text: 'Medidores de Presión-Temperatura', style: 'celdaCabecera' },
                                        { text: 'Tarjeta de MTTO', style: 'celdaCabecera' },
                                        { text: 'Señalizaciones', style: 'celdaCabecera' }
                                    ],
                                    [
                                        { text: '-', style: 'celda' },
                                        { text: '-', style: 'celda' },
                                        { text: '-', style: 'celda' },
                                        { text: '-', style: 'celda' },
                                        { text: '-', style: 'celda' },
                                        { text: '-', style: 'celda' }
                                    ],
                                    [{ text: 'Conclusiones', colSpan: 6, style: 'celdaCabecera' }, {}, {}, {}, {}, {}],
                                    [{
                                        ul: [
                                            ...conclusionesTabla3.map(row => { return { text: row, style: 'lista' } })
                                        ],
                                        colSpan: 6
                                    },
                                    {}, {}, {}, {}, {}
                                    ],
                                    [{ text: 'Recomendaciones', colSpan: 6, style: 'celdaCabecera' }, {}, {}, {}, {}],
                                    [{
                                        ul: [
                                            ...recomendacionesTabla3.map(row => { return { text: row, style: 'lista' } })
                                        ],
                                        colSpan: 6
                                    },
                                    {}, {}, {}, {}, {}]
                                ]
                            }
                        }
                    ],
                    unbreakable: true,
                    marginTop: 10,
                    marginBottom: 10,
                },
                {
                    stack: [
                        {
                            text: [
                                { text: 'Tabla Nº 4: ', bold: true, italics: true },
                                { text: 'Condiciones Operativas de los Cilindros de Almacenamiento.' }
                            ],
                            alignment: 'left',
                        },
                        {
                            table: {
                                widths: ['auto', 'auto', 'auto', '*', 'auto', 'auto'],
                                headerRows: 1,
                                body: [
                                    [
                                        { text: 'N° Cilindros', style: 'celdaCabecera' },
                                        { text: 'Cilindros Activos', style: 'celdaCabecera' },
                                        { text: 'Cilindros Inactivos', style: 'celdaCabecera' },
                                        { text: 'Medidores de Presión y Temperatura', style: 'celdaCabecera' },
                                        { text: 'Ventilación', style: 'celdaCabecera' },
                                        { text: 'Estado del Sistema', style: 'celdaCabecera' }
                                    ],
                                    [
                                        { text: '-', style: 'celda' },
                                        { text: '-', style: 'celda' },
                                        { text: '-', style: 'celda' },
                                        { text: '-', style: 'celda' },
                                        { text: '-', style: 'celda' },
                                        { text: '-', style: 'celda' }
                                    ],
                                    [{ text: 'Conclusiones', colSpan: 6, style: 'celdaCabecera' }, {}, {}, {}, {}, {}],
                                    [{
                                        ul: [
                                            ...conclusionesTabla4.map(row => { return { text: row, style: 'lista' } })
                                        ],
                                        colSpan: 6
                                    },
                                    {}, {}, {}, {}, {}
                                    ],
                                    [{ text: 'Recomendaciones', colSpan: 6, style: 'celdaCabecera' }, {}, {}, {}, {}],
                                    [{
                                        ul: [
                                            ...recomendacionesTabla4.map(row => { return { text: row, style: 'lista' } })
                                        ],
                                        colSpan: 6
                                    },
                                    {}, {}, {}, {}, {}]
                                ]
                            }
                        }
                    ],
                    unbreakable: true,
                    marginTop: 10,
                    marginBottom: 10,
                    pageBreak: "before"
                },
                {
                    text: 'Surtidores de Gas',
                    style: 'subtitulo',
                    tocItem: true,
                    tocMargin: [20, 0, 0, 0],
                    pageBreak: "before"
                },
                {
                    stack: [
                        {
                            text: [
                                { text: 'Tabla Nº 5: ', bold: true, italics: true },
                                { text: 'Condiciones Operativas del Surtidor (Parte I)' }
                            ],
                            alignment: 'left',
                        },
                        {
                            table: {
                                widths: ['auto', 'auto', 'auto', '*', 'auto', 'auto'],
                                headerRows: 1,
                                body: [
                                    [
                                        { text: 'Estado del Surtidor', style: 'celdaCabecera' },
                                        { text: 'N° Surtidores', style: 'celdaCabecera' },
                                        { text: 'Surtidores Operativos', style: 'celdaCabecera' },
                                        { text: 'Surtidores Inoperativos', style: 'celdaCabecera' },
                                        { text: 'Señalizaciones', style: 'celdaCabecera' },
                                        { text: 'Tipo de Estación', style: 'celdaCabecera' }
                                    ],
                                    [
                                        { text: form.adispSurtidorActivo == "Si" ? "Encendido" : "Apagado", style: 'celda' },
                                        { text: '-', style: 'celda' },
                                        { text: '-', style: 'celda' },
                                        { text: '-', style: 'celda' },
                                        { text: '-', style: 'celda' },
                                        { text: form.estTipoEstacion, style: 'celda' }
                                    ],
                                    [{ text: 'Conclusiones', colSpan: 6, style: 'celdaCabecera' }, {}, {}, {}, {}, {}],
                                    [{
                                        ul: [
                                            ...conclusionesTabla5.map(row => { return { text: row, style: 'lista' } })
                                        ],
                                        colSpan: 6
                                    },
                                    {}, {}, {}, {}, {}
                                    ],
                                    [{ text: 'Recomendaciones', colSpan: 6, style: 'celdaCabecera' }, {}, {}, {}, {}],
                                    [{
                                        ul: [
                                            ...recomendacionesTabla5.map(row => { return { text: row, style: 'lista' } })
                                        ],
                                        colSpan: 6
                                    },
                                    {}, {}, {}, {}, {}]]
                            }
                        }
                    ],
                    unbreakable: true,
                    marginTop: 10,
                    marginBottom: 10,
                }, {
                    stack: [
                        {
                            text: [
                                { text: 'Tabla Nº 6: ', bold: true, italics: true },
                                { text: 'Condiciones Operativas del Surtidor (Parte II)' }
                            ],
                            alignment: 'left',
                        },
                        {
                            table: {
                                widths: ['auto', 'auto', 'auto', '*', 'auto', 'auto'],
                                headerRows: 1,
                                body: [
                                    [
                                        { text: 'SCV', style: 'celdaCabecera' },
                                        { text: 'Tipo de Isla', style: 'celdaCabecera' },
                                        { text: 'Estado de Pantalla', style: 'celdaCabecera' },
                                        { text: 'N° Boquillas', style: 'celdaCabecera' },
                                        { text: 'N° Boquillas Activas', style: 'celdaCabecera' },
                                        { text: 'N° Boquillas Inactivas', style: 'celdaCabecera' }
                                    ],
                                    [
                                        { text: form.adispScvInstalado == "No" ? "No instalado" : (form.adispScvOperativo == "Si" ? "Activo" : "Instalado pero inactivo"), style: 'celda' },
                                        { text: form.caractTipoIsla, style: 'celda' },
                                        // { text: form.adispPantallaOperativa == "No" ? "Inoperativa" : (form.adispPantallaClaraNitida == "Si" ? "Operativa" : "Operativa con imperfecciones"), style: 'celda' },
                                        { text: '-', style: 'celda' },
                                        { text: '-', style: 'celda' },
                                        { text: '-', style: 'celda' }
                                    ],
                                    [{ text: 'Conclusiones', colSpan: 6, style: 'celdaCabecera' }, {}, {}, {}, {}, {}],
                                    [{
                                        ul: [
                                            ...conclusionesTabla6.map(row => { return { text: row, style: 'lista' } })
                                        ],
                                        colSpan: 6
                                    },
                                    {}, {}, {}, {}, {}
                                    ],
                                    [{ text: 'Recomendaciones', colSpan: 6, style: 'celdaCabecera' }, {}, {}, {}, {}],
                                    [{
                                        ul: [
                                            ...recomendacionesTabla6.map(row => { return { text: row, style: 'lista' } })
                                        ],
                                        colSpan: 6
                                    },
                                    {}, {}, {}, {}, {}]]
                            }
                        }
                    ],
                    unbreakable: true,
                    marginTop: 10,
                    marginBottom: 10,
                    pageBreak: "before"
                },
                {
                    text: 'REGISTRO FOTOGRÁFICO',
                    style: 'titulo',
                    tocItem: true,
                    tocMargin: [0, 0, 0, 0],
                    pageBreak: 'before',
                    pageOrientation: "portrait"
                },
                {
                    table: {
                        widths: "*",
                        heights: "auto",
                        headerRows: 0,
                        body: [
                            [{ image: 'imageNotFound' }, { image: 'imageNotFound' }],
                            [{ image: 'imageNotFound' }, { image: 'imageNotFound' }],
                            [{ image: 'imageNotFound' }, { image: 'imageNotFound' }],
                            [{ image: 'imageNotFound' }, { image: 'imageNotFound' }],
                        ]
                    },
                    alignment: "center",
                    marginTop: 10,
                    marginBottom: 10,

                }
            ],
            styles: {
                titulo: {
                    fontSize: 14,
                    alignment: 'center',
                    leadingIndent: 0,
                    marginTop: 10,
                    marginBottom: 10,
                    bold: true
                },
                subtitulo: {
                    fontSize: 12,
                    alignment: 'left',
                    leadingIndent: 0,
                    marginTop: 10,
                    marginBottom: 10,
                    bold: true
                },
                firmaRol: {
                    fontSize: 10,
                    marginBottom: 40,
                    leadingIndent: 0,
                    alignment: 'center',
                    bold: true
                },
                firmaNombre: {
                    fontSize: 10,
                    alignment: 'center',
                    leadingIndent: 0,
                },
                firmaCargo: {
                    fontSize: 10,
                    alignment: 'center',
                    bold: true,
                    leadingIndent: 0,
                },
                parrafo: {
                    fontSize: 12,
                    bold: false,
                    leadingIndent: 30,
                    marginTop: 10,
                    marginBottom: 10,
                    lineHeight: 1.5
                },
                celdaCabecera: {
                    fontSize: 11,
                    bold: true,
                    alignment: 'center',
                    leadingIndent: 0,
                    fillColor: '#729fcf',
                    margin: [0, 3]
                },
                celda: {
                    fontSize: 11,
                    alignment: 'center',
                    leadingIndent: 0,
                    margin: [0, 3]
                },
                lista: {
                    fontSize: 11,
                    alignment: 'left',
                    leadingIndent: 0,
                    margin: [15, 3]
                }
            },
            defaultStyle: {
                alignment: 'justify',
            },
            images: {
                cabecera: cabecera,
                emblema: emblema,
                figura01: figura01,
                imageNotFound: imageNotFound
            }
        }

        return pdfMake.createPdf(dd);
    }

    public openPdf(form: GoForm01): void {
        this.createPdf(form).then(e => e.open())
    }

    public downloadPdf(form: GoForm01): void {
        this.createPdf(form).then(e => e.download())
    }

    private startCase(nombre: string | null): string {
        if(nombre != null){
            return nombre.split(' ')
            .map(palabra => palabra.charAt(0).toUpperCase() + palabra.slice(1).toLowerCase())
            .join(' ');
        }else{
            return ""
        }
        
    }

    private getConclusionesTabla1(form: GoForm01) {
        let items: string[] = []

        items.push(`El establecimiento es de ${form.emrcAccesibilidad == "Si" ? "fácil" : "difícil"} acceso, la infraestructura esta ${form.emrcInfraestructura?.toLowerCase()}.`)

        switch (form.caractDelimitacion?.length) {
            case 1:
                items.push(`Existe${form.caractDelimitacion[0] == "Franjas amarillas alternas" ? "n" : " un"} ${form.caractDelimitacion[0].toLowerCase()} como delimitación perimetral del área.`)
                break;
            case 2:
                items.push(`El área está delimitada por ${form.caractDelimitacion[0].toLowerCase()} y un ${form.caractDelimitacion[1].toLowerCase()}.`)
                break;
            default:
                items.push(`El área no cuenta con delimitaciones perimetráles.`)
                break;
        }

        if (form.emrcMaleza != "No presente") {
            items.push(`Se observó ${form.emrcMaleza?.toLowerCase()} maleza en el lugar.`)
        }

        return items
    }

    private getRecomendacionesTabla1(form: GoForm01) {
        let items: string[] = []

        if (form.caractIluminacionNta != "Correcta") {
            items.push(`Mejorar la iluminación del establecimiento para brindar un mejor servicio, en especial en horarios nocturnos, y para garantizar seguridad a la hora de inspeccionar.`)
        }

        if (form.emrcMaleza == "Abundante") {
            items.push(`Realizar jornadas de desmalezamiento, para disminuir la maleza presente en la estación.`)
        }

        if (items.length == 0) {
            items.push(`Sin recomendaciones.`)
        }

        return items
    }

    private getConclusionesTabla2(form: GoForm01) {
        let items: string[] = []

        if (form.emrcCorrosion == "Si") {
            if (form.emrcPinturaNta == "Pintada") {
                items.push(`Tubería con pintura en buen estado pero con corrosión.`)
            } else {
                items.push(`Tubería con pintura en mal estado y con corrosión.`)
            }
        } else {
            if (form.emrcPinturaNta == "Pintada") {
                items.push(`Pintura en buen estado y sin corrosión.`)
            } else {
                items.push(`Pintura en mal estado y con corrosión.`)
            }
        }

        if (form.emrcDiametroEntrada == form.emrcDiametroSalida) {
            items.push(`Las tuberías de entrada y salida comparten los mismos diámetro.`)
        } else {
            items.push(`Las tuberías de entrada y salida tienen diámetros diferentes.`)
        }

        return items
    }

    private getRecomendacionesTabla2(form: GoForm01) {
        let items: string[] = []

        if (form.emrcCorrosion == "Si") {
            items.push(`Se debe ejecutar plan de mantenimiento para corregir la corrosión presente en el sistema de tuberías.`)
        }

        if (items.length == 0) {
            items.push(`Sin recomendaciones.`)
        }

        return items
    }

    private getConclusionesTabla3(form: GoForm01) {
        let items: string[] = []

        if (items.length == 0) {
            items.push(`Sin conclusiones.`)
        }

        return items
    }

    private getRecomendacionesTabla3(form: GoForm01) {
        let items: string[] = []

        if (items.length == 0) {
            items.push(`Sin recomendaciones.`)
        }

        return items
    }

    private getConclusionesTabla4(form: GoForm01) {
        let items: string[] = []

        if (items.length == 0) {
            items.push(`Sin conclusiones.`)
        }

        return items
    }

    private getRecomendacionesTabla4(form: GoForm01) {
        let items: string[] = []

        if (items.length == 0) {
            items.push(`Sin recomendaciones.`)
        }

        return items
    }

    private getConclusionesTabla5(form: GoForm01) {
        let items: string[] = []

        if (items.length == 0) {
            items.push(`Sin conclusiones.`)
        }

        return items
    }

    private getRecomendacionesTabla5(form: GoForm01) {
        let items: string[] = []

        if (items.length == 0) {
            items.push(`Sin recomendaciones.`)
        }

        return items
    }

    private getConclusionesTabla6(form: GoForm01) {
        let items: string[] = []

        if (form.adispScvInstalado == "Si") {
            items.push(`El sistema de conteo vehicular se encuentra instalado ${form.adispScvOperativo == "Si" ? "y" : "pero no está"} operativo.`)
        } else {
            items.push(`El sistema de conteo vehicular no se encuentra instalado.`)
        }

        if (form.adispPantallaOperativa == "Si") {
            // if (form.adispPantallaClaraNitida == "Si") {
            //     items.push(`La pantalla del surtidor está operativa y es clara y nitida.`)
            // }else{
            //     items.push(`La pantalla del surtidor está operativa pero no es clara ni nitida.`)
            // }
        } else {
            items.push(`La pantalla del surtidor no está operativa.`)
        }

        if (items.length == 0) {
            items.push(`Sin conclusiones.`)
        }

        return items
    }

    private getRecomendacionesTabla6(form: GoForm01) {
        let items: string[] = []
        
        if (form.adispScvInstalado == "No" || form.adispScvOperativo == "No") {
            items.push(`Se debe poner en funcionamiento el sistema de conteo vehicular poder registrar número de vehículos atendidos asi como también el volumen de gas despachado, y de este modo obtener datos necesarios para evaluar posibles ajustes que se deban realizar a las tarifa.`)
        }

        // if (form.adispPantallaOperativa == "No" || form.adispPantallaClaraNitida == "No") {
        //     items.push(`La pantalla del surtidor encendida y en óptimas condiciones para poder llevar un registro registrar del volumen de gas despachado en metros cúbicos.`)
        // }

        if (items.length == 0) {
            items.push(`Sin recomendaciones.`)
        }

        return items
    }
}