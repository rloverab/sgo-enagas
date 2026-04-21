import { Step } from "../interfaces/step_v2";

export const HERMETICIDAD_STEPS_FULL: Step[] = [
  // ─────────────────────────────────────────────────────────────
  // MÓDULO: GESTIÓN (Pasos 1 – 8)
  // ─────────────────────────────────────────────────────────────
  // ✅ NUEVO PASO: Registro inicial de la solicitud
  {
    id: "REGISTRO_SOLICITUD",
    title: "Recepción de Solicitud",
    description: "El solicitante completa el Formato 9.0 'Solicitud de Prueba de Hermeticidad' con datos del equipo, ubicación, fecha requerida y justificación técnica. El sistema valida campos obligatorios y genera número de trámite.",
    action: "Registrar Solicitud en Formato 9.0",
    departments: ["dep:gau"],
    positions: ["Técnico"],
    roles: ["registrador"],
    assignmentLogic: "OR",
    group: "Gestión",
    isDecision: false,
    transitions: {
      "main": "EVALUACION_SOLICITUD"
    }
  },
  // ✅ PASO RENOMBRADO: De SOLICITUD → EVALUACION_SOLICITUD
  {
    id: "EVALUACION_SOLICITUD",
    title: "Evaluación de Solicitud",
    description: "El Gerente de Atención a Usuarios revisa la solicitud: verifica viabilidad técnica, disponibilidad de recursos, prioridad operativa y cumplimiento de requisitos. Decide autorizar o rechazar con justificación.",
    action: "¿Autorizar la ejecución de la Prueba de Hermeticidad?",
    departments: ["dep:gau"],
    positions: ["Gerente"],
    roles: ["aprobador"],
    assignmentLogic: "OR",
    group: "Gestión",
    isDecision: true,
    transitions: {
      "alt1": "DESIGNACION_PRINCIPAL",
      "alt2": "FIN_PROCESO_RECHAZO"
    }
  },
  {
    id: "FIN_PROCESO_RECHAZO",
    title: "Notificación de Rechazo",
    description: "El sistema notifica al solicitante el rechazo de la solicitud con los motivos registrados por el Gerente. Se archiva el trámite con estado 'Rechazado'.",
    action: "Notificar resultado al solicitante",
    departments: ["dep:gau"],
    positions: ["Técnico"],
    roles: ["notificador"],
    assignmentLogic: "OR",
    group: "Gestión",
    isDecision: false,
    transitions: {
      "main": "FIN_PROCESO"
    }
  },
  {
    id: "DESIGNACION_PRINCIPAL",
    description: "El Supervisor designa al Técnico Líder y al de Apoyo.",
    action: "Seleccionar Personal Técnico",
    departments: ["dep:gau"],
    positions: ["Supervisor(a)"],
    roles: ["revisor"],
    assignmentLogic: "OR",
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
    departments: ["dep:gau"],
    positions: ["Supervisor(a)"],
    roles: ["revisor"],
    assignmentLogic: "OR",
    group: "Gestión",
    isDecision: true,
    transitions: {
      "alt1": "DESIGNACION_OPERACIONES",
      "alt2": "CONTACTO_SOLICITANTE"
    }
  },
  {
    id: "DESIGNACION_OPERACIONES",
    description: "El Supervisor designa al Técnico.",
    action: "Seleccionar Personal Técnico",
    departments: ["dep:go"],
    positions: ["Supervisor(a)"],
    roles: ["revisor"],
    assignmentLogic: "OR",
    group: "Gestión",
    transitions: {
      "main": "CONTACTO_SOLICITANTE"
    }
  },
  {
    id: "CONTACTO_SOLICITANTE",
    description: "Coordinación de fecha y hora de la prueba con el solicitante.",
    action: "Registrar Programación",
    title: "Programación de Prueba",
    departments: ["dep:gau"],
    positions: ["Técnico"],
    roles: ["ejecutor"],
    assignmentLogic: "OR",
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
    departments: ["dep:gau", "dep:go"],
    positions: ["Supervisor(a)"],
    roles: ["revisor"],
    assignmentLogic: "OR",
    group: "Gestión",
    transitions: {
      "main": "VERIFICACION_EQUIPOS"
    }
  },
  {
    id: "VERIFICACION_EQUIPOS",
    description: "Técnicos verifican equipos/piezas en Check List (Formato 9.1)",
    action: "Verifica equipos con Check List 9.1",
    departments: ["dep:gau"],
    positions: ["Técnico"],
    roles: ["ejecutor"],
    assignmentLogic: "AND",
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
    departments: ["dep:gau"],
    positions: ["Supervisor(a)"],
    roles: ["ejecutor"],
    assignmentLogic: "OR",
    group: "Gestión",
    transitions: {
      "main": "ORDEN_SALIDA"
    }
  },
  {
    id: "ORDEN_SALIDA",
    description: "Técnico Líder emite Orden de Salida de Bienes",
    action: "Emite Orden de Salida de Bienes",
    departments: ["dep:gau"],
    positions: ["Técnico"],
    roles: ["ejecutor"],
    assignmentLogic: "OR",
    group: "Gestión",
    transitions: {
      "main": "RESULTADO_FINAL"
    }
  },
  // ─────────────────────────────────────────────────────────────
  // MÓDULO: CAMPO (Pasos 9 – 19)
  // ─────────────────────────────────────────────────────────────  
  {
    id: "RESULTADO_FINAL",
    description: "Selecciona 'Sí' o 'No' en ¿Pasó? según %variación final; completa observaciones/recomendaciones",
    action: "Registra resultado final en Ficha 9.2",
    departments: ["dep:gau"],
    positions: ["Técnico"],
    roles: ["ejecutor"],
    assignmentLogic: "OR",
    group: "Campo",
    transitions: {
      "main": "ELABORACION_INFORME"
    }
  },
  // ─────────────────────────────────────────────────────────────
  // MÓDULO: CIERRE (Pasos 20 – 25)
  // ─────────────────────────────────────────────────────────────  
  {
    id: "ELABORACION_INFORME",
    description: "Elabora Informe Técnico con apoyo del equipo",
    action: "Elabora Informe Técnico",
    departments: ["dep:gau"],
    positions: ["Técnico"],
    roles: ["ejecutor"],
    assignmentLogic: "OR",
    group: "Cierre",
    transitions: {
      "main": "FIN_PROCESO"
    }
  }
];