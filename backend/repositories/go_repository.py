from repositories.base_repository import BaseRepository


class GORepository(BaseRepository):
    """
    Repositorio específico para la base de datos de Gerencia de Operaciones.
    Solo sabe cómo interactuar con CouchDB.
    """
    def save(self, doc: dict) -> dict:
        """Guarda un documento en sgo_go"""
        return super().save(doc)

    def get(self, doc_id: str) -> dict:
        """Obtiene un documento por ID"""
        return super().get(doc_id)

    def update(self, doc: dict) -> dict:
        """Actualiza un documento"""
        return super().update(doc)
