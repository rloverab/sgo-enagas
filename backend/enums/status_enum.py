from enum import Enum


class Status(str, Enum):
    PENDING = "Pendiente"
    IN_PROGRESS = "En curso"
    COMPLETED = "Completado"
    CANCELLED = "Cancelado"