from datetime import date
from enum import StrEnum
from typing import List, Optional
from pydantic import BaseModel, Field

# Sexo
class Sex(StrEnum):
    M = "M"
    F = "F"
    O = "O"

# Usuario
class User(BaseModel):
    id: str = Field(alias="_id", description="Identificador")
    first_name: str = Field(alias="firstName", description="Primer nombre")
    second_name: Optional[str] = Field(alias="secondName", default=None, description="Segundo nombre")
    first_surname: str = Field(alias="firstSurname", description="Primer apellido")
    second_surname: Optional[str] = Field(alias="secondSurname", default=None, description="Segundo apellido")
    id_document: str = Field(alias="idDocument", description="Documento de identidad")
    sex: Sex = Field(description="Sexo")
    birth_dte: Optional[date] = Field(alias="birthDate", default=None, description="Fecha de nacimiento")
    email: str = Field(description="Correo electrónico")
    position_id: str = Field(alias="positionId", description="Identificación de funciones")
    is_active: bool = Field(description="Usuario activo")

    class Config:
        populate_by_name = True
        use_enum_values = True

# Departamento u oficina
class Department(BaseModel):
    id: str = Field(alias="_id", description="Identificador")
    name: str = Field(description="Nombre del departamento")
    code: Optional[str] = Field(description="Código del departamento", default=None)

    class Config:
        populate_by_name = True

# Función o cargo
class Position(BaseModel):
    id: str = Field(alias="_id", description="Identificador")
    title: str = Field(description="Definición de funciones")
    department_id: str = Field(description="Identificador del departamento")
    permissions: List[str] = Field(description="Permisos", default_factory=list)

    class Config:
        populate_by_name = True