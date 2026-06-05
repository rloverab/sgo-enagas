from typing import Literal
from pydantic import BaseModel, ConfigDict, Field


class Step(BaseModel):
    id: str = Field(description="Identificador único del paso (ej: 'P16', 'VARIACION_OK')")
    title: str | None = Field(default=None, description="Título descriptivo del paso")
    description: str = Field(description="Descripción del paso (incluye rol si deseas)")
    action: str = Field(description="Instrucción breve en imperativo (para UI)")
    departments: list[str] | None = Field(None, description="Unidad organizativa responsable")
    positions: list[str] | None = Field(None, alias="positions", description="Cargo institucional")
    roles: list[str] | None = Field(default=None, description="Rol que ejecuta el paso (ej: 'Técnico Líder')")
    skip: Literal[True, False] = False
    assignment_logic: Literal['OR', 'AND', 'ESCALONADO'] = Field(default='OR',alias="assignmentLogic",description="Semántica de interpretación de los arreglos de asignación")
    
    # Soporta múltiples transiciones con etiquetas
    transitions: dict[str, str] = Field(
        default_factory=dict,
        description="Mapa: etiqueta_de_flecha (ej: 'Sí', 'No', '✔') → id del próximo paso"
    )
    
    # Opcional: para nodos de tipo decisión (visualmente rombo en Mermaid)
    is_decision: bool = Field(alias="isDecision", default=False, description="True si es un nodo de decisión (ej: ¿% ≤ 1%?)")
    
    # Opcional: para agrupar pasos (ej: dentro de subgraph 'Módulo Campo')
    group: str | None = Field(default=None, description="Nombre del grupo/subgraph (ej: 'Gestión', 'Campo')")

    document_name: str | None = Field(alias="documentName", default=None)

    model_config = ConfigDict(
        populate_by_name=True
    )