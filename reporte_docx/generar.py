from pathlib import Path
from docxtpl import DocxTemplate


# 1. Ruta de la plantilla original
plantilla_path = "plantilla.docx"

# 2. Ruta del archivo que se va a generar
salida_dir = Path("salida")
salida_dir.mkdir(exist_ok=True)

salida_path = salida_dir / "reporte_generado.docx"

# 3. Datos que se van a inyectar
contexto = {
    "institucion": "Universidad Nacional",
    "fecha": "2026-08-22",
    "responsable": "Oficina de Planeación",
    "estado": "En proceso"
}

# 4. Cargar la plantilla
tpl = DocxTemplate(plantilla_path)

# 5. Renderizar la plantilla con los datos
tpl.render(contexto)

# 6. Guardar el nuevo documento
tpl.save(salida_path)

print(f"Documento generado en: {salida_path}")