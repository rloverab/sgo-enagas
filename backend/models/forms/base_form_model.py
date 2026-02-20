from typing import Optional

from pydantic import ConfigDict, Field

from backend.models.base_document_model import BaseDocument
# from ..base_document_model import BaseDocument



class BaseForm(BaseDocument):    
    # Documento Base de Datos
    form_office: Optional[str] = Field(alias="formOffice", default=None, description="Identificación de oficina a la que está viculado el formulario")
    form_form: Optional[int] = Field(alias="formForm", default=None, description="Identificador del formulario")
    form_year: Optional[int] = Field(alias="formYear", default=None, description="Año en que se generó el formulario")
    form_month: Optional[int] = Field(alias="formMonth", default=None, description="Mes en que se generó el formulario")
    form_id: Optional[int] = Field(alias="formId", default=None, description="Identificador del formulario")
    form_descrip: Optional[str] = Field(alias="formDescrip", default=None, description="Descripción del formulario")
    
    model_config = ConfigDict(
        json_schema_extra = {
            "example": {
                "formOffice": "go",
                "formForm": 1,
                "formYear": 2025,
                "formMonth": 4,
                "formId": 1
            }
        },
        populate_by_name=True
    ) 