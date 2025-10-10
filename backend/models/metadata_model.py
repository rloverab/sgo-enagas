from typing import Optional
from pydantic import BaseModel, ConfigDict, Field



class Metadata(BaseModel):
    id: Optional[str] = Field(alias="_id", default=None, description="Identificador del documento")
    office: Optional[str] = Field(default=None, description="Identificación de oficina a la que está viculado el documento")
    type: Optional[str] = Field(default=None, description="Identificador del tipo de documento")
    year: Optional[int] = Field(default=None, description="Año en que se generó el documento")
    month: Optional[int] = Field(default=None, description="Mes en que se inició el documento")
    seq_id: Optional[int] = Field(alias="seqId", default=None, description="Identificador secuencias del documento")
    descrip: Optional[str] = Field(default=None, description="Descripción del documento")

    model_config = ConfigDict(
        json_schema_extra = {
            "example": {
                "office": "gau",
                "type": "ph",
                "year": 2025,
                "month": 9,
                "seqId": 1
            }
        },
        populate_by_name=True
    ) 