from couchdb3.exceptions import ConflictError as Conflict
from couchdb3.exceptions import NotFoundError as NotFound

# class Conflict(ConflictError):
#     """Excepción para operaciones que causan conflicto (ej. recurso duplicado)."""
#     pass

# class NotFound(Exception):
#     """Excepción cuando un recurso solicitado no existe."""
#     pass

class DatabaseConfigurationError(Exception):
    """Faltan credenciales obligatorias para conectarse a la base de datos."""
    pass