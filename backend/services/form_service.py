from datetime import datetime
from typing import Any, Dict

from backend.models.common.base_form_model import BaseForm
from backend.services.counter_service import CounterService
# from backend.core.config import settings
# from backend.core.database.manager import database_manager as dbm

# from ..models.forms.base_form_model import BaseForm
# from ..services.counter_service import CounterService

class FormService:
    def __init__(self):
        self._database = dbm.get_database(settings.DB_NAME_FORMS)

    def create_sequential_form(self, form: BaseForm) -> Dict[str, Any]:
        """
        Guarda cualquier formulario que herede de BaseForm
        con un ID secuencial basado en año y mes.
        """

        # Validación de campos obligatorios
        if not form.form_office:
            raise ValueError("form_office es obligatorio")
        
        if not form.form_form:
            raise ValueError("form_form es obligatorio")
        
        # Obtenemos el servicio de contador
        counter_service = CounterService(db=self._database)

        # Aseguramos que tenga los campos necesarios
        now = datetime.now()

        if form.form_year is None:            
            form.form_year = now.year

        if form.form_month is None:            
            form.form_month = now.month

        # Obtener el proximo ID secuencial
        counter_id = f"counter:{form.form_office}:{form.form_form}:{form.form_year:04d}:{form.form_month:02d}"
        seq_id = counter_service.get_next_id(counter_id=counter_id)

        # Convertir a dic listo para CouchDB
        doc = form.model_dump(mode="json", by_alias=True, exclude_none=True)
        
        # Generar el _id con el patrón
        doc["formId"] = seq_id
        doc["_id"] = f"{form.form_office}-form-{form.form_form:02d}-{form.form_year:04d}-{form.form_month:02d}-{seq_id:03d}"

        # Guardar
        return self._database.save(doc=doc)
    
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
