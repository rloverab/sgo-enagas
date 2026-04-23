# notifications/registry.py
# Handler. Strategy Pattern
import logging
from typing import Callable, Dict


logger = logging.getLogger(__name__)
_HANDLERS: Dict[str, Callable[[dict], bool]] = {}

def register_handler(step_name: str):
    def decorator(func: Callable[[dict], bool]):
        _HANDLERS[step_name] = func
        return func
    return decorator

def dispatch_notification(step_name: str, payload: dict):
    handler = _HANDLERS.get(step_name)
    if not handler:
        logger.warning(f"No hay handler registrado para el paso: {step_name}")
        return False
    
    try:
        return handler(payload)
    except Exception as e:
        logger.error(f"Fallo en notificacions para {step_name}: {e}")
        return False
