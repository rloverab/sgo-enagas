/**
 * Modelo para pasos de un diagrama de flujo técnico (ej: prueba de hermeticidad).
 * Soporta decisiones, ciclos, roles y agrupación.
 */
export interface Step {
  /**
   * Identificador único del paso.
   * Ej: "PRUEBA_ARREGLO", "VARIACION_P1", "PRUEBA_JABONOSA".
   */
  id: string;

  /**
   * Título descriptivo del paso (opcional).
   * Puede incluir referencias a normas, formatos o acciones clave.
   */
  title?: string;

  /**
   * Descripción detallada del paso.
   * Debe incluir criterios de ejecución, requisitos o consideraciones técnicas.
   */
  description: string;

  /**
   * Instrucción breve en modo imperativo para mostrar en la UI.
   * Ej: "Verificar presión", "Registrar resultado", "Notificar al supervisor".
   */
  action: string;

  /**
   * Unidades organizativas que pueden ejecutar o son responsables del paso.
   * 
   * 📌 Lógica por defecto: **OR** (cualquiera de los departamentos puede ejecutar).
   * Si requieres lógica AND (colaboración obligatoria), usa el campo `collaborationMode`.
   * 
   * Ej: ['DEPT_CALIDAD', 'DEPT_OPERACIONES']
   */
  departments?: string[];

  /**
   * Cargos institucionales habilitados para ejecutar este paso.
   * 
   * 📌 Lógica por defecto: **OR** (cualquier cargo listado puede ejecutar).
   * Futuro: migrar a `jobTitles` para mayor claridad semántica.
   * 
   * Ej: ['Tecnico de Laboratorio', 'Jefe de Turno']
   * @deprecated Considera migrar a `jobTitles` en próxima versión.
   */
  positions?: string[];

  /**
   * Roles funcionales en el flujo de trabajo (para asignación dinámica o auditoría).
   * 
   * Ej: ['ejecutor', 'revisor', 'aprobador']
   * 📌 Un paso puede requerir múltiples roles si involucra validaciones cruzadas.
   */
  roles?: string[];

  /**
   * Define cómo interpretar los arreglos de asignación:
   * - 'OR': Cualquiera de los elementos puede ejecutar (por defecto).
   * - 'AND': Todos los elementos deben participar (colaboración obligatoria).
   * - 'ESCALONADO': Se intenta con el primero, si no está disponible, con el siguiente.
   */
  assignmentLogic?: 'OR' | 'AND' | 'ESCALONADO';

  /**
   * Grupo lógico para agrupar pasos en visualizaciones (ej: subgraph en Mermaid).
   */
  group?: string;

  /**
   * Indica si el paso representa un nodo de decisión (rombo en diagramas de flujo).
   * Si es true, `transitions` debe contener al menos dos rutas condicionales.
   */
  isDecision?: boolean;

  /**
   * Mapa de transiciones salientes: etiqueta de condición → ID del siguiente paso.
   * 
   * Ejemplos:
   * ```ts
   * { "Sí": "SIGUIENTE_PASO" }
   * { "No": "REINTENTAR_PRUEBA" }
   * { "✔": "PROTOCOLO_SEGURIDAD", "✘": "REPORTAR_INCIDENCIA" }
   * {} // Flujo terminado
   * ```
   */
  transitions: Record<string, string>;

  skip?: boolean;

  documentName?: string;
}