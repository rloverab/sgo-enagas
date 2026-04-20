import { Step } from "../interfaces/step_v2";

export const HERMETICIDAD_STEPS_FULL: Step[] = [
  // ─────────────────────────────────────────────────────────────
  // MÓDULO: GESTIÓN (Pasos 1 – 8)
  // ─────────────────────────────────────────────────────────────
  {
    id: "SOLICITUD",
    // description: "Gerente AU recibe solicitud y envía correo al Supervisor AU con copia al Gerente OP",
    description: "El Gerente aprueba la solicitud, notifica al supervisor correspondiente y envía una copia de dicha notificación a la Gerencia de Operaciones.",
    action: "¿Autorizar la ejecución de la Prueba de Hermeticidad?",
    role: "Gerente AU",
    group: "Gestión",
    isDecision: true,
    transitions: {
      "alt1": "DESIGNACION_PRINCIPAL",
      "alt2": "FIN_PROCESO"
    }
  },
  {
    id: "DESIGNACION_PRINCIPAL",
    description: "El Supervisor designa al Técnico Líder y al de Apoyo.", // Usar mat-chip para mostrar esto: (≤1 día hábil)
    action: "Seleccionar Personal Técnico",
    role: "Supervisor AU",
    group: "Gestión",
    transitions: {
      "main": "EVALUACION_COMPLEJIDAD"
    }
  },
  {
    id: "EVALUACION_COMPLEJIDAD",
    title: "Requerimiento de Soporte",
    description: "Evaluación de complejidad y necesidad de soporte operativo.",
    action: "¿Requiere esta prueba apoyo de la Gerencia de Operaciones?",
    role: "Supervisor AU",
    group: "Gestión",
    isDecision: true,
    transitions: {
      // "alt1": "SOLICITUD_OPERACIONES",
      "alt1": "DESIGNACION_OPERACIONES",
      "alt2": "CONTACTO_SOLICITANTE"
    }
  },
  // {
  //   id: "SOLICITUD_OPERACIONES",
  //   description: "Supervisor AU solicita apoyo a Supervisor OP (copia a Gerentes)",
  //   action: "Solicita apoyo a Operaciones",
  //   role: "Supervisor AU",
  //   group: "Gestión",
  //   transitions: {
  //     "main": "DESIGNACION_OPERACIONES"
  //   }
  // },
  {
    id: "DESIGNACION_OPERACIONES",
    description: "El Supervisor designa al Técnico.", // (≤1 día hábil) y responde con copia
    action: "Seleccionar Personal Técnico",
    role: "Supervisor OP",
    group: "Gestión",
    transitions: {
      // "main": "CONFIRMACION_TECNICOS"
      "main": "CONTACTO_SOLICITANTE"
    }
  },
  // {
  //   id: "CONFIRMACION_TECNICOS",
  //   description: "Técnicos confirman recepción y designación por correo",
  //   action: "Confirma designación por correo",
  //   role: "Técnico Líder / Apoyo",
  //   group: "Gestión",
  //   transitions: {
  //     "main": "CONTACTO_SOLICITANTE"
  //   }
  // },
  {
    id: "CONTACTO_SOLICITANTE",
    description: "Coordinación de fecha y hora de la prueba con el solicitante.", // (≤1 día)
    action: "Registrar Programación",
    title: "Programación de Prueba",
    role: "Técnico Líder",
    group: "Gestión",
    transitions: {
      "main": "GESTION_LOGISTICA"
    }
  },
  {
    id: "GESTION_LOGISTICA",
    title: "Gestión de Logística y Viáticos",
    description: "Gestiona transporte y viáticos (si aplica)",
    action: "Registrar Transporte y Viáticos",
    role: "Supervisor AU / OP",
    group: "Gestión",
    transitions: {
      "main": "VERIFICACION_EQUIPOS"
    }
  },
  {
    id: "VERIFICACION_EQUIPOS",
    description: "Técnicos verifican equipos/piezas en Check List (Formato 9.1)",
    action: "Verifica equipos con Check List 9.1",
    role: "Técnico Líder / Apoyo",
    group: "Gestión",
    isDecision: true,
    transitions: {
      "alt1": "ORDEN_SALIDA",
      "alt2": "REQUERIMIENTO_INSUMOS"
    }
  },
  {
    id: "REQUERIMIENTO_INSUMOS",
    description: "Supervisor AU formula requerimiento de insumos faltantes",
    action: "Formula requerimiento de insumos",
    role: "Supervisor AU",
    group: "Gestión",
    transitions: {
      "main": "ORDEN_SALIDA"
    }
  },
  {
    id: "ORDEN_SALIDA",
    description: "Técnico Líder emite Orden de Salida de Bienes",
    action: "Emite Orden de Salida de Bienes",
    role: "Técnico Líder",
    group: "Gestión",
    transitions: {
      "main": "RESULTADO_FINAL"
    }
  },
  // {
  //   id: "EQUIPAMIENTO_VEHICULO",
  //   description: "Equipan vehículo con lo listado en Check List (Formato 9.1)",
  //   action: "Carga equipos al vehículo",
  //   role: "Técnico Apoyo / Líder",
  //   group: "Gestión",
  //   transitions: {
  //     "main": "VERIFICACION_EPP_CAMPO"
  //   }
  // },

  // ─────────────────────────────────────────────────────────────
  // MÓDULO: CAMPO (Pasos 9 – 19)
  // ─────────────────────────────────────────────────────────────
  // {
  //   id: "VERIFICACION_EPP_CAMPO",
  //   description: "Técnico Líder verifica EPP y equipos en Ficha 9.2, Parte 1 (sección 1.1 y 1.2)",
  //   action: "Verifica EPP y equipos en Ficha 9.2",
  //   role: "Técnico Líder",
  //   group: "Campo",
  //   transitions: {
  //     "main": "INSPECCION_INICIAL"
  //   }
  // },
  // {
  //   id: "INSPECCION_INICIAL",
  //   description: "Inspección en campo: válvulas abiertas, define tramos, detecta medidor",
  //   action: "Realiza inspección inicial en campo",
  //   role: "Técnico Líder",
  //   group: "Campo",
  //   isDecision: true,
  //   transitions: {
  //     "alt1": "REGISTRAR_MEDIDOR",
  //     "alt2": "PRUEBA_ARREGLO"
  //   }
  // },
  // {
  //   id: "REGISTRAR_MEDIDOR",
  //   description: "Registra en Observaciones orientación para contactar operadora (retiro/prueba medidor)",
  //   action: "Registra medidor en observaciones",
  //   role: "Técnico Líder",
  //   group: "Campo",
  //   transitions: {
  //     "main": "PRUEBA_ARREGLO"
  //   }
  // },
  // {
  //   id: "PRUEBA_ARREGLO",
  //   description: "Presuriza arreglo mecánico ×1.5, espera 20 min y verifica ΔP = 0",
  //   action: "Presuriza arreglo y verifica ΔP = 0",
  //   role: "Técnico Líder",
  //   group: "Campo",
  //   isDecision: true,
  //   transitions: {
  //     "alt1": "PROTOCOLO_SEGURIDAD",
  //     "alt2": "CORREGIR_ARREGLO"
  //   }
  // },
  // {
  //   id: "CORREGIR_ARREGLO",
  //   description: "Realiza adecuaciones/correcciones al arreglo mecánico",
  //   action: "Corrige arreglo mecánico",
  //   role: "Técnico Apoyo",
  //   group: "Campo",
  //   transitions: {
  //     "main": "PRUEBA_ARREGLO"
  //   }
  // },
  // {
  //   id: "PROTOCOLO_SEGURIDAD",
  //   description: "Aplica protocolo: señalización, vigilancia, desacople de gas, ☑ en Ficha 9.2",
  //   action: "Confirma Protocolo de Seguridad",
  //   role: "Técnico Apoyo / Líder",
  //   group: "Campo",
  //   transitions: {
  //     "main": "BARRIDO_TUBERIA"
  //   }
  // },
  // {
  //   id: "BARRIDO_TUBERIA",
  //   description: "Barrido con aire comprimido; ☑ en Ficha 9.2",
  //   action: "Realiza barrido de tubería",
  //   role: "Técnico Apoyo / Líder",
  //   group: "Campo",
  //   transitions: {
  //     "main": "INSTALACION_ARREGLO"
  //   }
  // },
  // {
  //   id: "INSTALACION_ARREGLO",
  //   description: "Instala arreglo mecánico en tramo; ☑ en Ficha 9.2",
  //   action: "Instala arreglo en tramo",
  //   role: "Técnico Apoyo / Líder",
  //   group: "Campo",
  //   transitions: {
  //     "main": "ACONDICIONAMIENTO_TRAMO"
  //   }
  // },
  // {
  //   id: "ACONDICIONAMIENTO_TRAMO",
  //   description: "Cierra válvulas, tapa extremos, retira medidor (si aplica); ☑ en Ficha 9.2",
  //   action: "Acondiciona tramo para prueba",
  //   role: "Técnico Apoyo / Líder",
  //   group: "Campo",
  //   transitions: {
  //     "main": "PRUEBA_HERMETICIDAD"
  //   }
  // },
  // {
  //   id: "PRUEBA_HERMETICIDAD",
  //   description: "Presuriza tramo, toma Pi/Ti → P1/T1 → P2/T2, calcula %variación",
  //   action: "Inicia prueba de hermeticidad",
  //   role: "Técnico Líder",
  //   group: "Campo",
  //   transitions: {
  //     "main": "VARIACION_P1"
  //   }
  // },
  // {
  //   id: "VARIACION_P1",
  //   description: "Compara Pi con P1. ¿%variación ≤ 1%?",
  //   action: "¿% variación ≤ 1% (P1 vs Pi)?",
  //   role: "Técnico Líder",
  //   group: "Campo",
  //   isDecision: true,
  //   transitions: {
  //     "alt1": "VARIACION_P2",
  //     "alt2": "PRUEBA_JABONOSA"
  //   }
  // },
  // {
  //   id: "VARIACION_P2",
  //   description: "Compara Pi con P2. ¿%variación ≤ 1%?",
  //   action: "¿% variación ≤ 1% (P2 vs Pi)?",
  //   role: "Técnico Líder",
  //   group: "Campo",
  //   isDecision: true,
  //   transitions: {
  //     "alt1": "DESPRESURIZAR",
  //     "alt2": "PRUEBA_JABONOSA"
  //   }
  // },
  // {
  //   id: "PRUEBA_JABONOSA",
  //   description: "Evalúa accesibilidad: ¿tubería superficial o inaccesible?",
  //   action: "¿Tubería accesible para jabonosa?",
  //   role: "Técnico Apoyo",
  //   group: "Campo",
  //   isDecision: true,
  //   transitions: {
  //     "alt1": "JABONOSA_EJECUCION",
  //     "alt2": "REGISTRAR_OBSERVACIONES"
  //   }
  // },
  // {
  //   id: "JABONOSA_EJECUCION",
  //   description: "Aplica jabón, detecta y corrige fugas",
  //   action: "Aplica jabón y corrige fugas",
  //   role: "Técnico Apoyo",
  //   group: "Campo",
  //   isDecision: true,
  //   transitions: {
  //     "alt1": "PRUEBA_HERMETICIDAD",
  //     "alt2": "REGISTRAR_OBSERVACIONES"
  //   }
  // },
  // {
  //   id: "REGISTRAR_OBSERVACIONES",
  //   description: "Registra ubicación de fugas, orientaciones y recomendaciones en Ficha 9.2, Parte 3",
  //   action: "Registra observaciones y recomendaciones",
  //   role: "Técnico Líder",
  //   group: "Campo",
  //   transitions: {
  //     "main": "DESPRESURIZAR"
  //   }
  // },
  // {
  //   id: "DESPRESURIZAR",
  //   description: "Abre válvula de purga y elimina aire del tramo",
  //   action: "Despresuriza tramo",
  //   role: "Técnico Apoyo",
  //   group: "Campo",
  //   transitions: {
  //     "main": "RESULTADO_FINAL"
  //   }
  // },
  {
    id: "RESULTADO_FINAL",
    description: "Selecciona 'Sí' o 'No' en ¿Pasó? según %variación final; completa observaciones/recomendaciones",
    action: "Registra resultado final en Ficha 9.2",
    role: "Técnico Líder",
    group: "Campo",
    transitions: {
      "main": "ELABORACION_INFORME"
    }
  },

  // ─────────────────────────────────────────────────────────────
  // MÓDULO: CIERRE (Pasos 20 – 25)
  // ─────────────────────────────────────────────────────────────
  // {
  //   id: "FIRMA_TECNICA",
  //   description: "Técnico Líder firma Ficha 9.2; recolecta firma(s) de Apoyo y coloca sello",
  //   action: "Firma técnica y coloca sello",
  //   role: "Técnico Líder",
  //   group: "Cierre",
  //   transitions: {
  //     "main": "FIRMA_RESPONSABLE"
  //   }
  // },
  // {
  //   id: "FIRMA_RESPONSABLE",
  //   description: "Recolecta firma del responsable de la edificación en Ficha 9.2",
  //   action: "Recolecta firma del responsable",
  //   role: "Técnico Líder",
  //   group: "Cierre",
  //   transitions: {
  //     "main": "COPIA_DIGITAL"
  //   }
  // },
  // {
  //   id: "COPIA_DIGITAL",
  //   description: "Realiza copia digital de Ficha 9.2 formulada (vía móvil)",
  //   action: "Toma copia digital de Ficha 9.2",
  //   role: "Técnico Líder",
  //   group: "Cierre",
  //   transitions: {
  //     "main": "ENTREGA_FISICA"
  //   }
  // },
  // {
  //   id: "ENTREGA_FISICA",
  //   description: "Entrega física de Ficha 9.2 al responsable de la edificación",
  //   action: "Entrega copia física de Ficha 9.2",
  //   role: "Técnico Líder",
  //   group: "Cierre",
  //   transitions: {
  //     "main": "RESGUARDO_EQUIPOS"
  //   }
  // },
  // {
  //   id: "RESGUARDO_EQUIPOS",
  //   description: "Desinstala y resguarda instrumentos, equipos y herramientas en vehículo",
  //   action: "Resguarda equipos y herramientas",
  //   role: "Técnico Apoyo",
  //   group: "Cierre",
  //   transitions: {
  //     "main": "RETIRO_DEL_SITIO"
  //   }
  // },
  // {
  //   id: "RETIRO_DEL_SITIO",
  //   description: "Personal técnico se retira del lugar",
  //   action: "Retírate del sitio",
  //   role: "Técnico Líder / Apoyo",
  //   group: "Cierre",
  //   transitions: {
  //     "main": "ELABORACION_INFORME"
  //   }
  // },
  {
    id: "ELABORACION_INFORME",
    description: "Elabora Informe Técnico con apoyo del equipo",
    action: "Elabora Informe Técnico",
    role: "Técnico Líder",
    group: "Cierre",
    transitions: {
      "main": "FIN_PROCESO"
    }
  }
];