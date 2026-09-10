from python_odt_template import ODTTemplate
from python_odt_template.jinja import get_odt_renderer
from python_odt_template.libreoffice import libreoffice

from pathlib import Path
from backend.database.manager import database_manager as dbm
from backend.stores.users.store import store as user_store
from backend.stores.activities.gau.ph.schemas import PhActivity
import locale

try:
    locale.setlocale(locale.LC_TIME, "es_VE.UTF-8")
except locale.Error:
    locale.setlocale(locale.LC_TIME, "es_VE")

doc = dbm.db.get("gau-ph-2026-06-001")
activity = PhActivity.model_validate(doc)

# 1. Ruta de la plantilla original
template_path = "gau-ph-template_v2.odt"

# 2. Ruta del archivo que se va a generar
salida_dir = Path("salida")
salida_dir.mkdir(exist_ok=True)

salida_path = salida_dir / "reporte_generado.odt"

users = user_store.get_users(department="Gerencia de Atención a Usuarios", position="Gerente")
user = users[0]
# portada_fecha = activity.updated_at.strftime("%B %Y")
portada_fecha = activity.updated_at.strftime("%d de %B del %Y")

if activity.solicitud.tipo_inmueble == "Casa" or True:
    tipo_inmueble = f"en la {activity.solicitud.tipo_inmueble.lower()} {activity.solicitud.detalle_inmueble_1.title()}"

if activity.solicitud.estado.title() == "Distrito Capital":
    estado = activity.solicitud.estado.upper()
else:
    estado = f"estado {activity.solicitud.estado}".upper()

municipio = activity.solicitud.municipio
parroquia = activity.solicitud.parroquia
ubicacion = f"{tipo_inmueble}, parroquia {parroquia.title()}, municipio {municipio.title()} del {estado.title()}"
fecha_solicitud = activity.solicitud.fecha_solicitud.strftime("%d de %B del %Y")
nombre_apellido_solicitante = " ".join(activity.solicitud.solicitante.title().split(" "))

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
        "cargo": f"{activity.personal_gau.lideres[0].position.title.title()}"
    },
    {
        "personal": f"{activity.personal_gau.lideres[0].name_1.title()} {activity.personal_gau.lideres[0].last_name_1.title()}",
        "cargo": f"{activity.personal_gau.lideres[0].position.title.title()}"
    },
    {
        "personal": f"{activity.personal_gau.lideres[0].name_1.title()} {activity.personal_gau.lideres[0].last_name_1.title()}",
        "cargo": f"{activity.personal_gau.lideres[0].position.title.title()}"
    }
]

context = {
    "id": activity.id,
    "elaborado_por": elaborado_por,
    "elaborado_personal": f"{activity.personal_gau.lideres[0].name_1.title()} {activity.personal_gau.lideres[0].last_name_1.title()}",
    "elaborado_cargo": f"{activity.personal_gau.lideres[0].position.title.title()}",
    "revisado_personal": f"{user.name_1.title()} {user.last_name_1.title()}",
    "revisado_cargo": f"{user.position.title.title()}",
    "portada_fecha": portada_fecha.title(),
    "tipo_inmueble": tipo_inmueble,
    "estado": estado,
    "municipio": municipio,
    "parroquia": parroquia,
    "ubicacion": ubicacion,
    "fecha_solicitud": fecha_solicitud,
    "solicitante": solicitante
}

odt_renderer = get_odt_renderer(media_path="inputs")

with ODTTemplate("inputs/gau-ph-template_v2.odt") as template:
    odt_renderer.render(
        template,
        context=context,
    )
    template.pack("outputs/report.odt")
    libreoffice.convert("report.pdf")