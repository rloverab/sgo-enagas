# notifications/engine.py
import logging
from pathlib import Path
from jinja2 import Environment, FileSystemLoader, TemplateNotFound

logger = logging.getLogger(__name__)

class TemplateEngine:
    def __init__(self, template_dir: str = "templates/notifications"):
    # def __init__(self, template_subfolder: str = "notifications"):
        # Calcula ruta absoluta desde ESTE archivo hacia arriba
        # base_dir = Path(__file__).resolve().parent.parent
        # self.template_dir = base_dir / "templates" / template_subfolder
        
        # Crea el directorio si no existe (útil para primeros despliegues)
        # self.template_dir.mkdir(parents=True, exist_ok=True)

        self.env = Environment(
            loader=FileSystemLoader(Path(template_dir)),
            autoescape=True
        )

        # logger.info(f"📂 TemplateEngine cargado. Ruta base: {self.template_dir}")

    def render(self, template_name: str, context: dict):
        try:
            template = self.env.get_template(f"{template_name}.html")
            return template.render(**context)
        except TemplateNotFound as e:
            raise ValueError(f"Template '{template_name}' no encontrado") from e

# Patrón Singleton
template_engine = TemplateEngine()
