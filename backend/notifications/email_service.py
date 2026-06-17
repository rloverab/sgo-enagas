# backend/notifications/email_service.py
import logging
import smtplib
from pathlib import Path
from email.message import EmailMessage
from backend.core.config import settings
from premailer import transform

logger = logging.getLogger(__name__)
logging.getLogger("premailer").setLevel(logging.ERROR)

def send_email(
    to: str | list[str],    
    subject: str,
    html_content: str,
    banner_path: str | None = None,
    cc: str | list[str] = None,
    cco: str | list[str] = None
) -> bool:    
    msg = EmailMessage()    
    msg['From'] = settings.EMAIL_DISPLAY_FROM or settings.EMAIL_USERNAME
    msg['To'] = ', '.join([to] if isinstance(to, str) else to)
    # msg['To'] = [to] if isinstance(to, str) else to
    if cc:
        msg['Cc'] = ', '.join([cc] if isinstance(to, str) else cc)
    if cco:
        msg['Cco'] = ', '.join([cco] if isinstance(to, str) else cco)
    msg['Subject'] = subject    
    
    # ✅ str() convierte Markup de Jinja2 a string nativo (evita errores MIME)
    
    msg.set_content(str(transform(html_content)), 'html', 'utf-8')
    
    if banner_path and Path(banner_path).exists():
        with open(banner_path, 'rb') as f:
            img_data = f.read()
            msg.add_related(img_data, 'image', 'png', cid='<banner>')

    try:
        with smtplib.SMTP(settings.EMAIL_HOST, settings.EMAIL_PORT) as server:
            if settings.EMAIL_USE_TLS:
                server.starttls()
            
            # 🔑 Login condicional: solo si hay credenciales Y el servidor soporta AUTH
            username = settings.EMAIL_USERNAME
            password = settings.EMAIL_PASSWORD
            
            if username and password and server.has_extn('AUTH'):
                server.login(username, password)
                
            server.send_message(msg)  # ✅ Más seguro que sendmail()
        logger.info(f"✅ Email enviado a {msg['To']} | {subject}")
        return True
    except Exception as e:
        logger.error(f"❌ Error enviando email: {e}")
        return False