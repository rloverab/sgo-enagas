from datetime import datetime
from typing import Any, Dict, Union

# from backend.models.forms.base_form_model import BaseForm
# from backend.models.procedures.base_procedure_model import BaseProcedure
# from backend.models.procedures.gau_ph_model import GauPHProcedure
# from backend.services.counter_service import CounterService
# from backend.core.config import settings
# from backend.core.database.manager import database_manager as dbm

from ..models.forms.base_form_model import BaseForm
from ..models.procedures.base_procedure_model import BaseProcedure
from ..models.procedures.gau_ph_model import GauPHProcedure
from ..services.counter_service import CounterService
from ..core.config import settings
from ..core.database.manager import database_manager as dbm

Procedure = Union[
    BaseProcedure, 
    GauPHProcedure
]

class ProcedureService:
    def __init__(self):
        self._database = dbm.get_database(settings.DB_NAME)

    def create_sequential_procedure(self, procedure: Procedure) -> Dict[str, Any]:
        """
        Guarda cualquier documento que herede de BaseProcedure
        con un ID secuencial basado en año y mes.
        """

        # Validación de campos obligatorios
        if not procedure:
            raise ValueError("procedure debe estar instanciado")
        
        if not procedure.metadata:
            raise ValueError("procedure.metadata debe estar instanciado")

        if not procedure.metadata.office:
            raise ValueError("office es obligatorio")
        
        if not procedure.metadata.type:
            raise ValueError("type es obligatorio")
        
        # Obtenemos el servicio de contador
        counter_service = CounterService(db=self._database)

        # Aseguramos que tenga los campos necesarios
        now = datetime.now()

        if procedure.metadata.year is None:            
            procedure.metadata.year = now.year

        if procedure.metadata.month is None:            
            procedure.metadata.month = now.month

        # Obtener el proximo ID secuencial
        counter_id = f"counter:{procedure.metadata.office.code}:{procedure.metadata.type.code}:{procedure.metadata.year:04d}:{procedure.metadata.month:02d}"
        print(counter_id)
        seq_id = counter_service.get_next_id(counter_id=counter_id)

        # Convertir a dic listo para CouchDB
        doc = procedure.model_dump(mode="json", by_alias=True, exclude_none=True)
        
        # Generar el _id con el patrón
        doc["metadata"]["seqId"] = seq_id
        doc["_id"] = f"{procedure.metadata.office.code}-{procedure.metadata.type.code}-{procedure.metadata.year:04d}-{procedure.metadata.month:02d}-{seq_id:03d}".lower()

        # Guardar        
        doc_id, status, doc_rev = self._database.save(doc=doc)
        new_doc = dict(self._database.get(docid=doc_id))
        return new_doc

    
    def update_form(self, form: BaseForm, partial: bool = False):
        """
        Actualiza cualquier formulario que herede de BaseForm.
        """
        # Validación de campos obligatorios
        if not form.id:
            raise ValueError("doc_id es obligatorio")
        
        if not form.rev:
            # doc = self._repository.get(doc_id=form.doc_id)
            doc = self._database.get(doc_id=form.id)
        
        if partial:
            dict = form.model_dump()
            
            for key in dict.keys():
                if key not in ["_id","_rev"]:
                    doc[key] = dict[key]

            # self._repository.save(doc)
            self._database.save(doc=doc)
        else:
            # self._repository.save(form.model_dump(by_alias=True))
            self._database.save(form.model_dump(by_alias=True))
        
    def _create_indexes(self):
        """Crear índices para mejor performance"""
        design = {
            "_id": "_design/forms",
            "indexes": {
                "idx_base_form": {
                    "index": {"fields": [
                        {"formOffice": "desc"},
                        {"formForm": "desc"},
                        {"formYear": "desc"}, 
                        {"formMonth": "desc"}, 
                        {"formId": "desc"}
                    ]},
                    "type": "json",
                    "name": "idx_base_form"
                }                
            },
            "views": {
                "list_view": {
                "map": """function(doc) {
                        if (doc.formOffice && doc.formYear && doc.formMonth) {
                            emit(
                                [doc.formOffice, doc.formYear, doc.formMonth, doc.formId],
                                {
                                    "_id": doc._id,
                                    "_rev": doc._rev,
                                    "formOffice": doc.formOffice,
                                    "formForm": doc.formForm,
                                    "formYear": doc.formYear,
                                    "formMonth": doc.formMonth,
                                    "formId": doc.formId,
                                    "formDescrip": doc.formDescrip,
                                    "createdAt": doc.createdAt,
                                    "updatedAt": doc.updatedAt
                                }
                            );
                        }
                    }"""
                }
            },
            "updates": {
                "partial_update": """function(doc, req) {
                    if (!doc) {
                        return [null, "Documento no existe"]
                    }
                    var updates ) JSON.parse(req.body);
                    for (var key in updates){
                        if (key != "_id" && key != "_rev") {
                            doc[key] = updates[key]
                        }
                    }
                    return [doc, "Actualizado"]
                }
                """
            }
        }

        try:
            doc = self._database.get("_design/forms")
            design["_rev"] = doc["_rev"]
        except:   
            pass

        doc = self._database.save(design)
