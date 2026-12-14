from zoneinfo import ZoneInfo

from relatorio.templates.opendocument import Template
from backend.data.connections import database_manager as dbm
from backend.data.repositories.users.store import store as user_store
from backend.core.config import settings
import locale

from backend.data.repositories.activities.gau.ph.schemas import PhActivity

try:
    locale.setlocale(locale.LC_TIME, "es_VE.UTF-8")
except locale.Error:
    locale.setlocale(locale.LC_TIME, "es_VE")

# Obtener datos
doc = dbm.db.get("gau-ph-2026-09-002")
# print(dict(doc))
activity = PhActivity.model_validate(dict(doc))
users = user_store.get_users(department="Gerencia de Atención a Usuarios", position="Gerente")
user = users[0]
portada_fecha = activity.updated_at.strftime("%d de %B del %Y")
fecha_ejecucion = activity.programacion.fecha_hora_utc.astimezone(ZoneInfo(settings.TIMEZONE)).strftime("%d de %B del %Y")

if activity.solicitud.tipo_inmueble == "Casa":
    tipo_inmueble = f"en la casa {activity.solicitud.detalle_inmueble_1.title()}"
elif activity.solicitud.tipo_inmueble == "Apartamento":
    tipo_inmueble = f"en el edificio {activity.solicitud.detalle_inmueble_1.title()}, apartamento {activity.solicitud.detalle_inmueble_3.title()}"
else:
    tipo_inmueble = f"en {activity.solicitud.detalle_inmueble_1.title()}"

if activity.solicitud.estado.title() == "Distrito Capital":
    estado = activity.solicitud.estado.upper()
else:
    estado = f"estado {activity.solicitud.estado}".upper()

municipio = activity.solicitud.municipio
parroquia = activity.solicitud.parroquia
ubicacion = f"{tipo_inmueble}, parroquia {parroquia.title()}, municipio {municipio.title()} del {estado.title()}"
fecha_solicitud = activity.solicitud.fecha_solicitud.strftime("%d de %B del %Y")
# nombre_apellido_solicitante = " ".join(activity.solicitud.solicitante.title().split(" "))
nombre_1 = activity.solicitud.nombre_1.strip().title()
apellido_1 = activity.solicitud.apellido_1.strip().title()
nombre_apellido_solicitante = f"{nombre_1} {apellido_1}"

if activity.personal_gau:
    personal_asistente = [f"{l.name_1.title()} {l.last_name_1.title()}" for l in activity.personal_gau.lideres]
    personal_asistente += [f"{l.name_1.title()} {l.last_name_1.title()}" for l in activity.personal_gau.apoyo]

if activity.personal_go:
    personal_asistente += [f"{l.name_1.title()} {l.last_name_1.title()}" for l in activity.personal_go.apoyo]

if activity.solicitud.sexo:
    if activity.solicitud.sexo.lower() == "masculino":
        solicitante = "del ciudadano"
    else:
        solicitante = "de la ciudadana"
    
    solicitante = f"{solicitante} {nombre_apellido_solicitante}"
else: # Fallback
    solicitante = f"el(la) ciudadano(a) {nombre_apellido_solicitante}"

elaborado_por = [
    {
        "personal": f"{activity.personal_gau.lideres[0].name_1.title()} {activity.personal_gau.lideres[0].last_name_1.title()}",
        "cargo": f"{activity.personal_gau.lideres[0].position.title.title()}",
        "organizacion": "ENAGAS",
        "telefono": "0414-0000000"
    },
    {
        "personal": f"{activity.personal_gau.lideres[0].name_1.title()} {activity.personal_gau.lideres[0].last_name_1.title()}",
        "cargo": f"{activity.personal_gau.lideres[0].position.title.title()}",
        "organizacion": "ENAGAS",
        "telefono": "0414-0000000"
    },
    {
        "personal": f"{activity.personal_gau.lideres[0].name_1.title()} {activity.personal_gau.lideres[0].last_name_1.title()}",
        "cargo": f"{activity.personal_gau.lideres[0].position.title.title()}",
        "organizacion": "ENAGAS",
        "telefono": "0414-0000000"
    }
]

tramos = [
    {
        "i": i + 1,
        **t.model_dump()
    }
    for i, t in enumerate(activity.prueba_hermeticidad.prueba_hermeticidad.tramos)
]



# Contexto para la plantilla
context = {
    "id": activity.id,
    "personal_asistente": ", ".join(personal_asistente),
    "elaborado_por": elaborado_por,
    "revisado_personal": f"{user.name_1.title()} {user.last_name_1.title()}",
    "revisado_cargo": f"{user.position.title.title()}",
    "portada_fecha": portada_fecha.title(),
    "fecha_ejecucion": fecha_ejecucion,
    "tipo_inmueble": tipo_inmueble,
    "estado": estado,
    "municipio": municipio,
    "parroquia": parroquia,
    "ubicacion": ubicacion,
    "fecha_solicitud": fecha_solicitud,
    "solicitante": solicitante,
    "tramos": tramos
}

# Generar ODT
template = Template(source='', filename='inputs/relatorio/gau-ph-template.odt')
doc_generated = template.generate(o=context).render()

with open('reporte.odt', 'wb') as f:
    f.write(doc_generated.getvalue())