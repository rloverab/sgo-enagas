from pydantic import BaseModel, ConfigDict, Field

from backend.models.common.type_model import Type



class Metadata(BaseModel):
    id: str | None = Field(alias="_id", default=None, description="Identificador del documento")
    office: Type | None = Field(default=None, description="Oficina a la que está viculado el documento")
    type: Type | None = Field(default=None, description="Tipo de procedimiento")
    year: int | None = Field(default=None, description="Año en que se generó el documento")
    month: int | None = Field(default=None, description="Mes en que se inició el documento")
    seq_id: int | None = Field(alias="seqId", default=None, description="Identificador secuencias del documento")
    descrip: str | None = Field(default=None, description="Descripción del documento")

    model_config = ConfigDict(
        # json_schema_extra = {
        #     "example": {
        #         "office": "gau",
        #         "type": "ph",
        #         "year": 2025,
        #         "month": 9,
        #         "seqId": 1
        #     }
        # },
        populate_by_name=True
    ) 