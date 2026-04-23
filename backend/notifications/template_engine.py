# backend/notifications/template_engine.py
from pathlib import Path
from jinja2 import Environment, FileSystemLoader, TemplateNotFound
import logging

logger = logging.getLogger(__name__)

# 📍 Ruta absoluta calculada desde este archivo (independiente de dónde inicies la app)
TEMPLATE_DIR = Path(__file__).resolve().parent.parent / "templates" / "notifications"
TEMPLATE_DIR.mkdir(parents=True, exist_ok=True)

env = Environment(loader=FileSystemLoader(str(TEMPLATE_DIR)), autoescape=True)

def render_template(template_name: str, context: dict) -> str:
    try:
        template = env.get_template(f"{template_name}.html")
        return template.render(**context)
    except TemplateNotFound:
        logger.error(f"❌ Template '{template_name}.html' no encontrado en {TEMPLATE_DIR}")
        raise