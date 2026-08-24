from pathlib import Path
from docxtpl import DocxTemplate
from backend.database.manager import database_manager as dbm
from backend.stores.activities.gau.ph.schemas import PhActivity
from backend.stores.users.store import store as user_store
import locale

try:
    locale.setlocale(locale.LC_TIME, "es_VE.UTF-8")
except locale.Error:
    locale.setlocale(locale.LC_TIME, "es_VE")

doc = dbm.db.get("gau-ph-2026-06-001")
# print(doc.keys())
# print(doc.get("checkList"))
activity = PhActivity.model_validate(doc)
# print(activity.model_dump_json(indent=4))


# 1. Ruta de la plantilla original
plantilla_path = "gau-ph-template.docx"

# 2. Ruta del archivo que se va a generar
salida_dir = Path("salida")
salida_dir.mkdir(exist_ok=True)

salida_path = salida_dir / "reporte_generado.docx"

# 3. Datos que se van a inyectar
# contexto = {
#     "institucion": "Universidad Nacional",
#     "fecha": "2026-08-22",
#     "responsable": "Oficina de Planeación",
#     "estado": "En proceso",    
# }
users = user_store.get_users(department="Gerencia de Atención a Usuarios", position="Gerente")
user = users[0]
portada_fecha = activity.updated_at.strftime("%B %Y")

if activity.solicitud.tipo_inmueble == "Casa" or True:
    tipo_inmueble = f"en la {activity.solicitud.tipo_inmueble} {activity.solicitud.detalle_inmueble_1}".upper()

if activity.solicitud.estado.title() == "Distrito Capital":
    estado = activity.solicitud.estado.upper()
else:
    estado = f"estado {activity.solicitud.estado}".upper()

municipio = activity.solicitud.municipio
parroquia = activity.solicitud.parroquia

contexto = {
    "id": activity.id.upper(),
    "elaborado_personal": f"{activity.personal_gau.lideres[0].name_1.title()} {activity.personal_gau.lideres[0].last_name_1.title()}",
    "elaborado_cargo": f"{activity.personal_gau.lideres[0].position.title.title()}",
    "revisado_personal": f"{user.name_1.title()} {user.last_name_1.title()}",
    "revisado_cargo": f"{user.position.title.title()}",
    "portada_fecha": portada_fecha.title(),
    "tipo_inmueble": tipo_inmueble,
    "estado": estado,
    "municipio": municipio,
    "parroquia": parroquia
}

# 4. Cargar la plantilla
tpl = DocxTemplate(plantilla_path)

# 5. Renderizar la plantilla con los datos
tpl.render(contexto)

# 6. Guardar el nuevo documento
tpl.save(salida_path)

print(f"Documento generado en: {salida_path}")