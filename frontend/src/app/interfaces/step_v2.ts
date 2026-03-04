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
   * Descripción clara del paso (puede incluir normas, formatos, acciones clave).
   */
  title?: string;

  /**
   * Descripción clara del paso (puede incluir normas, formatos, acciones clave).
   */
  description: string;

  /**
   * Instrucción breve en imperativo (para UI)
   */
  action: string;

  /**
   * Rol responsable (opcional, útil para asignación o auditoría).
   */
  role?: string;

  /**
   * Grupo lógico (ej: para generar subgraph en Mermaid).
   */
  group?: string;

  /**
   * Indica si es un nodo de decisión (rombo visual en diagrama).
   */
  isDecision?: boolean;

  /**
   * Transiciones salientes: etiqueta → id_siguiente.
   * 
   * Ejemplos:
   *   { "Sí": "SIGUIENTE" }
   *   { "No": "PRUEBA_JABONOSA" }
   *   { "✔": "PROTOCOLO_SEGURIDAD" }
   *   { "Reintentar": "PRUEBA_ARREGLO" }  // bucle
   *   {} → flujo terminado
   */
  transitions: Record<string, string>;
}