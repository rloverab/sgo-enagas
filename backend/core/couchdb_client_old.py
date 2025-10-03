import logging
from typing import Dict, List, Optional, Union
import niquests
import json
import os
from datetime import datetime as dt

# Configurar logger para esta clase
logger = logging.getLogger(__name__)
# logger.setLevel(logging.DEBUG) # Puedes ajustar el nivel según necesites
# handler = logging.StreamHandler() # O FileHandler
# formatter = logging.Formatter('%(asctime)s - %(name)s - %(levelname)s - %(message)s')
# handler.setFormatter(formatter)
# logger.addHandler(handler)


# Definir una excepción personalizada para errores de CouchDB
class CouchDBError(Exception):
    """Excepción base para errores específicos de CouchDB."""
    def __init__(self, message: str, status_code: Optional[int] = None, response_text: Optional[str] = None):
        super().__init__(message)
        self.status_code = status_code
        self.response_text = response_text

class CouchDBClient:
    HEADERS = {"Content-Type": "application/json"}

    def __init__(self, url:str, username:str, password:str):
        """
        Inicializa el cliente de CouchDB.

        Args:
            url (str): La URL base del servidor CouchDB (ej: http://localhost:5984).
            username (str): Nombre de usuario para la autenticación.
            password (str): Contraseña para la autenticación.
        """
        self._url = url.rstrip('/') # Asegurarse de que no termina en '/'
        # Crear una sesión para reutilizar conexiones y manejar auth
        self._session = niquests.Session()
        self._session.auth = (username, password)
        # self._session.headers.update(self.HEADERS) # Opcional: actualizar headers de sesión
        
    async def create_database(self, database_name: str) -> bool:
        """
        Crea una nueva base de datos en CouchDB.

        Args:
            database_name (str): El nombre de la base de datos a crear.

        Returns:
            bool: True si la base de datos se creó con éxito o ya existía, False en caso de error.
        """
        url = f"{self._url}/{database_name}"
        response = None
        try:
            response = self._session.put(url)
            response.raise_for_status()
            if response.status_code == 201:
                logger.info(f"Base de datos '{database_name}' creada con éxito.")
                return True
            elif response.status_code == 412:
                logger.info(f"La base de datos '{database_name}' ya existe.")
                return True # Considerar éxito si ya existe
            else:
                # Esto no debería alcanzarse debido a raise_for_status, pero por si acaso
                msg = f"Error inesperado al crear la base de datos: {response.status_code} - {response.text}"
                logger.error(msg)
                return False
        except niquests.exceptions.RequestException as e:
            status_code = getattr(response, 'status_code', None)
            response_text = getattr(response, 'text', '')
            if status_code == 412:
                 logger.info(f"La base de datos '{database_name}' ya existe (detectado por error HTTP).")
                 return True
            logger.error(f"Error de red o HTTP al crear la base de datos '{database_name}': {e}")
            if response is not None:
                logger.debug(f"Respuesta de CouchDB: {response_text}")
            return False
    
    async def find_documents(
        self,
        database_name: str,
        selector: Optional[Dict] = None,
        sort: Optional[List[Dict]] = None,
        limit: Optional[int] = None,
        skip: Optional[int] = None,
        fields: Optional[List[str]] = None,
        use_index: Optional[str] = None
    ) -> Optional[List[Dict]]:
        """
        Realiza una consulta Mango Query en la base de datos de CouchDB.

        Args:
            database_name (str): El nombre de la base de datos.
            selector (dict, optional): El selector Mango Query. Defaults to None ({}).
            sort (list, optional): La especificación de ordenamiento. Defaults to None.
            limit (int, optional): El límite de documentos a retornar. Defaults to None.
            skip (int, optional): El número de documentos a omitir. Defaults to None.
            fields (list, optional): Los campos a incluir en los resultados. Defaults to None.
            use_index (str, optional): El nombre del identificador del índice a utilizar. Defaults to None.

        Returns:
            list[dict] | None: Una lista de documentos encontrados o None si hay un error.
                               Devuelve una lista vacía si no se encuentran documentos.
        """
        url = f"{self._url}/{database_name}/_find"
        payload = {"selector": selector if selector else {}}
        response = None

        if sort:
            payload["sort"] = sort
        if limit is not None: # Permitir 0
            payload["limit"] = limit
        if skip is not None: # Permitir 0
            payload["skip"] = skip
        if fields:
            payload["fields"] = fields
        if use_index:
            payload["use_index"] = use_index

        try:
            response = self._session.post(
                url,
                headers=self.HEADERS,
                data=json.dumps(payload)
            )
            response.raise_for_status()
            result = response.json()
            docs = result.get("docs", [])
            logger.debug(f"Consulta _find devolvió {len(docs)} documentos.")
            return docs
        except niquests.exceptions.RequestException as e:
            logger.error(f"Error al ejecutar la consulta _find en '{database_name}': {e}")
            if response is not None:
                try:
                    logger.debug(f"Respuesta de CouchDB: {response.json()}")
                except json.JSONDecodeError:
                    logger.debug(f"Respuesta de CouchDB (no JSON): {response.text}")
            return None
        except json.JSONDecodeError as e:
            logger.error(f"Error al decodificar JSON de la respuesta _find: {e}")
            return None
        
    async def get_all_documents(
        self,
        database_name: str,
        include_docs: bool = False,
        only_docs: bool = True
    ) -> Optional[Union[Dict, List[Dict]]]:
        """
        Obtiene todos los documentos de una base de datos de CouchDB.

        Args:
            database_name (str): El nombre de la base de datos.
            include_docs (bool, optional): Indica si se debe incluir el contenido completo
                                         de los documentos en la respuesta. Defaults to False.
            only_docs (bool, optional): Si es True, devuelve solo una lista de documentos,
                                        filtrando documentos de diseño. Defaults to True.

        Returns:
            dict | list[dict] | None: La respuesta JSON completa de CouchDB si `only_docs` es False,
                                      una lista de documentos si `only_docs` es True,
                                      o None si hay un error.
        """
        url = f"{self._url}/{database_name}/_all_docs"
        params = {}
        response = None
        if include_docs or only_docs:
            params["include_docs"] = "true"

        try:
            response = self._session.get(url, params=params)
            response.raise_for_status()
            result = response.json()

            if only_docs:
                rows = result.get("rows", [])
                docs = [x["doc"] for x in rows if "doc" in x]
                # Filtrar documentos de diseño
                filtered_docs = [doc for doc in docs if not doc.get("_id", "").startswith("_design")]
                logger.debug(f"get_all_documents devolvió {len(filtered_docs)} documentos (sin _design).")
                return filtered_docs
            logger.debug("get_all_documents devolvió la respuesta completa de _all_docs.")
            return result
        except niquests.exceptions.RequestException as e:
            logger.error(f"Error al obtener todos los documentos de '{database_name}': {e}")
            if response is not None:
                try:
                    logger.debug(f"Respuesta de CouchDB: {response.json()}")
                except json.JSONDecodeError:
                    logger.debug(f"Respuesta de CouchDB (no JSON): {response.text}")
            return None
        except json.JSONDecodeError as e:
             logger.error(f"Error al decodificar JSON de la respuesta _all_docs: {e}")
             return None
        except KeyError as e: # Por si faltan claves en la respuesta
             logger.error(f"Error al procesar la respuesta de _all_docs: Clave faltante {e}")
             return None

    async def create_document(
        self,
        database_name: str,
        document: Dict,
        batch_ok: bool = False
    ) -> Optional[Dict]:
        """
        Crea un nuevo documento en la base de datos de CouchDB.

        Args:
            database_name (str): El nombre de la base de datos.
            document (dict): El documento a crear (diccionario de Python).
            batch_ok (bool, optional): Indica si se debe usar batch=ok. Defaults to False.

        Returns:
            dict | None: La respuesta JSON de CouchDB (contiene 'id' y 'rev') o None si hay un error.
        """
        url = f"{self._url}/{database_name}"
        headers = self.HEADERS
        response = None
        if batch_ok:
            url += "?batch=ok"
        try:
            response = self._session.post(
                url,
                headers=headers,
                data=json.dumps(document)
            )
            response.raise_for_status()
            result = response.json()
            logger.debug(f"Documento creado con ID: {result.get('id')}")
            return result
        except niquests.exceptions.RequestException as e:
            logger.error(f"Error al crear el documento en '{database_name}': {e}")
            if response is not None:
                try:
                    logger.debug(f"Respuesta de CouchDB: {response.json()}")
                except json.JSONDecodeError:
                    logger.debug(f"Respuesta de CouchDB (no JSON): {response.text}")
            return None
        except json.JSONDecodeError as e:
             logger.error(f"Error al decodificar JSON de la respuesta create_document: {e}")
             return None

    async def create_documents_bulk(
        self,
        database_name: str,
        documents: List[Dict],
        batch_ok: bool = True
    ) -> Optional[List[Dict]]:
        """
        Crea múltiples documentos en la base de datos de CouchDB usando _bulk_docs.

        Args:
            database_name (str): El nombre de la base de datos.
            documents (list[dict]): Una lista de documentos a crear.
                                    Nota: Si los documentos tienen '_rev', se intentará actualizarlos.
                                          Para creación nueva, asegúrate de que '_rev' no esté presente.
            batch_ok (bool, optional): Indica si se debe usar batch=ok. Defaults to True.

        Returns:
            list[dict] | None: La lista de resultados de CouchDB para cada documento
                               (contiene 'id', 'rev' o 'error') o None si hay un error.
        """
        url = f"{self._url}/{database_name}/_bulk_docs"
        headers = self.HEADERS
        payload = {"docs": documents}
        response = None
        if batch_ok:
            url += "?batch=ok"
        try:
            response = self._session.post(
                url,
                headers=headers,
                data=json.dumps(payload)
            )
            response.raise_for_status()
            result = response.json()
            logger.info(f"Se enviaron {len(documents)} documentos en lote a '{database_name}'.")
            return result
        except niquests.exceptions.RequestException as e:
            logger.error(f"Error al crear documentos en lote en '{database_name}': {e}")
            if response is not None:
                try:
                    logger.debug(f"Respuesta de CouchDB: {response.json()}")
                except json.JSONDecodeError:
                    logger.debug(f"Respuesta de CouchDB (no JSON): {response.text}")
            return None
        except json.JSONDecodeError as e:
             logger.error(f"Error al decodificar JSON de la respuesta _bulk_docs: {e}")
             return None
        
    async def create_index(self, database_name: str, index_def: Dict) -> Optional[Dict]:
        """
        Crea un índice en la base de datos de CouchDB.

        Args:
            database_name (str): El nombre de la base de datos donde crear el índice.
            index_def (dict): La definición del índice (objeto JSON).
                           Debe contener las claves 'index' y 'type'.
                           Opcionalmente puede contener 'name', 'ddoc', 'partial_filter_selector'.

        Returns:
            dict | None: La respuesta JSON de CouchDB (contiene 'result', 'id', 'name') o None si hay un error.
        """
        url = f"{self._url}/{database_name}/_index"
        headers = self.HEADERS
        response = None
        try:
            response = self._session.post(
                url,
                headers=headers,
                data=json.dumps(index_def)
            )
            response.raise_for_status()
            result = response.json()
            logger.info(f"Índice creado/actualizado en '{database_name}': {result.get('name', 'N/A')}")
            return result
        except niquests.exceptions.RequestException as e:
            logger.error(f"Error al crear el índice en '{database_name}': {e}")
            if response is not None:
                try:
                    logger.debug(f"Respuesta de CouchDB: {response.json()}")
                except json.JSONDecodeError:
                     logger.debug(f"Respuesta de CouchDB (no JSON): {response.text}")
            return None
        except json.JSONDecodeError as e:
             logger.error(f"Error al decodificar JSON de la respuesta _index: {e}")
             return None
    
    async def create_view(self, database_name: str, design_doc_id: str, views_def: Dict) -> Optional[Dict]:
        """
        Crea o actualiza un documento de diseño con vistas en CouchDB.

        Args:
            database_name (str): Nombre de la base de datos.
            design_doc_id (str): Nombre del diseño (ej. 'estadisticas'), sin prefijo '_design/'.
            views_def (dict): Diccionario con las definiciones de vistas.

        Returns:
            dict | None: La respuesta JSON de CouchDB o None si hay error.
        """
        url = f"{self._url}/{database_name}/_design/{design_doc_id}"
        headers = self.HEADERS
        # Construimos el cuerpo del diseño
        design_doc = {
            "views": views_def,
            "language": "javascript"
        }
        response = None
        try:
            response = self._session.put(
                url,
                headers=headers,
                data=json.dumps(design_doc)
            )
            response.raise_for_status()
            result = response.json()
            logger.info(f"Vista(s) creada(s)/actualizada(s) en '{database_name}' (_design/{design_doc_id}).")
            return result
        except niquests.exceptions.RequestException as e:
            logger.error(f"Error al crear/actualizar la vista en '{database_name}': {e}")
            if response is not None:
                try:
                    logger.debug(f"Respuesta de CouchDB: {response.json()}")
                except json.JSONDecodeError:
                    logger.debug(f"Respuesta de CouchDB (no JSON): {response.text}")
            return None
        except json.JSONDecodeError as e:
             logger.error(f"Error al decodificar JSON de la respuesta create_view: {e}")
             return None
        
    async def get_all_databases(self) -> Optional[List[str]]:
        """Obtiene la lista de todas las bases de datos."""
        url = f"{self._url}/_all_dbs"
        response = None
        try:
            response = self._session.get(url)
            response.raise_for_status()
            dbs = response.json()
            logger.debug(f"Lista de bases de datos obtenida: {len(dbs)} encontradas.")
            return dbs
        except niquests.exceptions.RequestException as e:
            logger.error(f"Error al obtener la lista de bases de datos: {e}")
            return None
        except json.JSONDecodeError as e:
             logger.error(f"Error al decodificar JSON de la respuesta _all_dbs: {e}")
             return None

    async def delete_database(self, database_name: str) -> bool:
        """Elimina una base de datos específica."""
        url = f"{self._url}/{database_name}"
        response = None
        try:
            response = self._session.delete(url)
            response.raise_for_status()
            logger.info(f"Base de datos '{database_name}' eliminada con éxito.")
            return True
        except niquests.exceptions.RequestException as e:
             status_code = getattr(response, 'status_code', None)
             if status_code == 404:
                  logger.info(f"La base de datos '{database_name}' no existe (no se pudo eliminar).")
                  return True # Considerar éxito si no existe
             logger.error(f"Error al eliminar la base de datos '{database_name}': {e}")
             return False

    async def update_document(
        self,
        database_name: str,
        doc_id: str,
        updated_document: Dict,
        doc_rev: Optional[str] = None
    ) -> Optional[Dict]:
        """
        Actualiza un documento en la base de datos de CouchDB.

        Args:
            database_name (str): El nombre de la base de datos.
            doc_id (str): El id del documento.
            updated_document (dict): El documento actualizado (diccionario de Python).
            doc_rev (str, optional): El id de la revisión.
                                     Si se omite se toma en cuenta la ultima revisión.

        Returns:
            dict | None: La respuesta JSON de CouchDB o None si hay un error.
        """
        url = f"{self._url}/{database_name}/{doc_id}"
        headers = self.HEADERS
        response = None
        try:
            current_rev = doc_rev
            if current_rev is None:
                # Obtener la revisión actual
                rev_response = self._session.get(f"{url}?fields=_rev")
                rev_response.raise_for_status()
                rev_data = rev_response.json()
                current_rev = rev_data.get("_rev")

            if current_rev is None:
                logger.error(f"No se encontró '_rev' para el documento '{doc_id}' en '{database_name}'.")
                return None

            updated_document["_rev"] = current_rev

            response = self._session.put(
                url=url,
                headers=headers,
                data=json.dumps(updated_document)
            )
            response.raise_for_status()
            result = response.json()
            logger.debug(f"Documento '{doc_id}' actualizado con nueva revisión: {result.get('rev')}")
            return result
        except niquests.exceptions.RequestException as e:
            logger.error(f"Error al actualizar el documento '{doc_id}' en '{database_name}': {e}")
            if response is not None:
                try:
                    logger.debug(f"Respuesta de CouchDB: {response.json()}")
                except json.JSONDecodeError:
                     logger.debug(f"Respuesta de CouchDB (no JSON): {response.text}")
            return None
        except json.JSONDecodeError as e:
             logger.error(f"Error al decodificar JSON de la respuesta update_document: {e}")
             return None
    
    async def query_view(
        self,
        db_name: str,
        design_doc: str,
        view_name: str,
        params: Optional[Dict] = None
    ) -> Optional[Dict]:
        """
        Consulta una vista CouchDB y devuelve los resultados en formato JSON.

        Args:
            db_name (str): Nombre de la base de datos.
            design_doc (str): Nombre del documento de diseño (sin _design/).
            view_name (str): Nombre de la vista.
            params (dict, optional): Diccionario con parámetros adicionales (group, key, reduce, etc.).

        Returns:
            dict | None: Respuesta en formato JSON o None si falla.
        """
        url = f"{self._url}/{db_name}/_design/{design_doc}/_view/{view_name}"
        response = None
        try:
            # Usar params directamente en get
            response = self._session.get(url, params=params)
            response.raise_for_status()
            result = response.json()
            logger.debug(f"Vista '{design_doc}/{view_name}' consultada en '{db_name}'.")
            return result
        except niquests.exceptions.RequestException as e:
            logger.error(f"Error al consultar la vista '{design_doc}/{view_name}' en '{db_name}': {e}")
            if response is not None:
                 status_code = response.status_code
                 try:
                     response_data = response.json()
                     logger.debug(f"Respuesta de CouchDB ({status_code}): {response_data}")
                     # Opcional: Lanzar excepción personalizada para errores de vista
                     # if status_code == 404:
                     #     raise CouchDBError(f"Vista no encontrada: {design_doc}/{view_name}", status_code, str(response_data))
                 except json.JSONDecodeError:
                     logger.debug(f"Respuesta de CouchDB ({status_code}): {response.text}")
            return None
        except json.JSONDecodeError as e:
             logger.error(f"Error al decodificar JSON de la respuesta query_view: {e}")
             return None

    async def backup_couchdb_database(self, db_name: str, backup_dir_name: str, backup_file_name: str) -> bool:
        """
        Crea un respaldo de una base de datos CouchDB específica guardando
        todos sus documentos en un archivo JSON.

        Args:
            db_name (str): El nombre de la base de datos a respaldar.
            backup_dir_name (str): El directorio donde se guardará el respaldo.
            backup_file_name (str): El nombre del archivo (sin ruta) donde se guardará el respaldo.

        Returns:
            bool: True si el respaldo fue exitoso, False en caso contrario.
        """
        logger.info(f"Iniciando respaldo de la base de datos '{db_name}'...")
        url = f"{self._url}/{db_name}/_all_docs?include_docs=true"
        backup_file_path = os.path.join(backup_dir_name, backup_file_name)
        response = None
        try:
            # 1. Obtener todos los documentos de la base de datos
            response = self._session.get(url)
            response.raise_for_status()
            data = response.json()
            docs = [row['doc'] for row in data.get('rows', []) if row.get('doc')]
            # Filtrar documentos eliminados que a veces aparecen con 'doc': null
            docs = [doc for doc in docs if doc]
            logger.info(f"Se encontraron {len(docs)} documentos para respaldar.")

            # 2. Crear la estructura del archivo de respaldo
            backup_data = {
                'source_database': db_name,
                'documents': docs,
                'backup_timestamp': dt.utcnow().isoformat() + 'Z'
            }

            # 3. Escribir los datos en el archivo JSON
            os.makedirs(backup_dir_name, exist_ok=True) # Crear directorio si no existe
            with open(backup_file_path, 'w', encoding='utf-8') as f:
                json.dump(backup_data, f, ensure_ascii=False, indent=4)

            logger.info(f"Respaldo de '{db_name}' completado exitosamente en '{backup_file_path}'.")
            return True

        except niquests.exceptions.RequestException as e:
            logger.error(f"Error de conexión o HTTP al respaldar '{db_name}': {e}")
            return False
        except json.JSONDecodeError as e:
            logger.error(f"Error al decodificar la respuesta JSON de CouchDB durante el respaldo: {e}")
            return False
        except IOError as e:
            logger.error(f"Error al escribir el archivo de respaldo '{backup_file_path}': {e}")
            return False
        except Exception as e:
            logger.exception(f"Ocurrió un error inesperado durante el respaldo de '{db_name}': {e}")
            return False
        
    async def restore_couchdb_database(self, db_name_to_restore: str, backup_dir_name: str, backup_file_name: str) -> bool:
        """
        Restaura una base de datos CouchDB desde un archivo de respaldo JSON.
        Crea la base de datos si no existe.

        Args:
            db_name_to_restore (str): El nombre de la base de datos donde se restaurarán los datos.
            backup_dir_name (str): El directorio donde se encuentra el archivo de respaldo.
            backup_file_name (str): El nombre del archivo de respaldo (sin ruta) desde donde leer.

        Returns:
            bool: True si la restauración fue exitosa, False en caso contrario.
        """
        logger.info(f"Iniciando restauración hacia la base de datos '{db_name_to_restore}' desde '{backup_file_name}'...")
        backup_file_path = os.path.join(backup_dir_name, backup_file_name)
        db_url = f"{self._url}/{db_name_to_restore}"
        bulk_docs_url = f"{db_url}/_bulk_docs"
        # auth = (self._username, self._password) # Ya está en la sesión

        try:
            # 1. Verificar si el archivo de respaldo existe
            if not os.path.exists(backup_file_path):
                logger.error(f"Error: El archivo de respaldo '{backup_file_path}' no existe.")
                return False

            # 2. Leer los datos del archivo de respaldo
            with open(backup_file_path, 'r', encoding='utf-8') as f:
                backup_data = json.load(f)

            documents_to_restore = backup_data.get('documents', [])
            if not documents_to_restore:
                logger.info(f"No se encontraron documentos en el archivo de respaldo '{backup_file_path}'.")
                return True # Considerar éxito si no hay nada que restaurar

            logger.info(f"Se encontraron {len(documents_to_restore)} documentos para restaurar.")

            # 3. Verificar si la base de datos destino existe, si no, crearla
            try:
                response_check = self._session.head(db_url)
                if response_check.status_code == 404:
                    logger.info(f"La base de datos '{db_name_to_restore}' no existe. Creándola...")
                    response_create = self._session.put(db_url)
                    response_create.raise_for_status()
                    logger.info(f"Base de datos '{db_name_to_restore}' creada.")
                elif response_check.status_code != 200:
                    response_check.raise_for_status() # Lanza error si no es 200 o 404
                else:
                    logger.info(f"La base de datos '{db_name_to_restore}' ya existe.")
            except niquests.exceptions.RequestException as e:
                logger.error(f"Error al verificar o crear la base de datos '{db_name_to_restore}': {e}")
                return False

            # 4. Restaurar los documentos usando _bulk_docs
            # Es importante eliminar _rev si existe, CouchDB asignará uno nuevo
            # o manejará conflictos si el _id ya existe.
            for doc in documents_to_restore:
                doc.pop('_rev', None) # Eliminar _rev para creación nueva

            payload = {'docs': documents_to_restore}
            headers = self.HEADERS
            response_bulk = self._session.post(bulk_docs_url, json=payload, headers=headers)
            response_bulk.raise_for_status() # Lanza excepción para errores HTTP

            # Opcional: Verificar la respuesta de _bulk_docs para errores individuales
            results = response_bulk.json()
            errors = [item for item in results if 'error' in item]
            success_count = len(results) - len(errors)
            logger.info(f"Restauración completada: {success_count} documentos procesados exitosamente.")

            if errors:
                logger.warning(f"Se encontraron {len(errors)} errores durante la restauración:")
                for error_item in errors[:5]: # Muestra los primeros 5 errores
                    logger.warning(f"  - id: {error_item.get('id')}, error: {error_item.get('error')}, reason: {error_item.get('reason')}")
                if len(errors) > 5:
                    logger.warning("  - ... (más errores)")
                # Opcional: Decidir si devolver False si hubo errores
                # return False

            return True

        except json.JSONDecodeError as e:
            logger.error(f"Error al leer o decodificar el archivo JSON de respaldo '{backup_file_path}': {e}")
            return False
        except IOError as e:
            logger.error(f"Error al leer el archivo de respaldo '{backup_file_path}': {e}")
            return False
        except niquests.exceptions.RequestException as e:
            logger.error(f"Error de conexión o HTTP durante la restauración a '{db_name_to_restore}': {e}")
            return False
        except Exception as e:
            logger.exception(f"Ocurrió un error inesperado durante la restauración a '{db_name_to_restore}': {e}")
            return False