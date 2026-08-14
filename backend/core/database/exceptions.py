class Conflict(Exception):
    """Excepción para operaciones que causan conflicto (ej. recurso duplicado)."""
    pass

class NotFound(Exception):
    """Excepción cuando un recurso solicitado no existe."""
    pass

class InvalidCredentials(Exception):
    """Credenciales inválidas (usuario o contraseña)"""
    pass

class DatabaseConfigurationError(Exception):
    """Faltan credenciales obligatorias para conectarse a la base de datos."""
    pass