# backend/notifications/email_service.py
from email.mime.image import MIMEImage
import logging
import smtplib
from pathlib import Path
from email.message import EmailMessage

logger = logging.getLogger(__name__)

def send_email(
    to: str | list[str],
    subject: str,
    html_content: str,
    smtp_config: dict,
    banner_path: str | None = None
) -> bool:
    msg = EmailMessage()
    # msg['From'] = 'notificaciones@enagas.gob.ve', #smtp_config['sender']
    # msg['From'] = smtp_config['sender']
    msg['From'] = smtp_config['displayFrom'] or smtp_config['sender']
    msg['To'] = ', '.join([to] if isinstance(to, str) else to)
    msg['Subject'] = subject
    
    # ✅ str() convierte Markup de Jinja2 a string nativo (evita errores MIME)
    msg.set_content(str(html_content), 'html', 'utf-8')
    
    if banner_path and Path(banner_path).exists():
        with open(banner_path, 'rb') as f:
            # related_part = msg.add_related(f.read(), 'image', 'png', cid='<banner>')

            # Configurar explícitamente el Content-Disposition
            # related_part.replace_header('Content-Disposition', 'inline; filename="banner.png"')
            
            img_data = f.read()
        
        
            msg.add_related(img_data, 'image', 'png', cid='<banner>')

    try:
        with smtplib.SMTP(smtp_config['host'], smtp_config['port']) as server:
            if smtp_config.get('tls', False):
                print(smtp_config.get('tls'))
                server.starttls()
            
            # 🔑 Login condicional: solo si hay credenciales Y el servidor soporta AUTH
            username = smtp_config.get('username') or smtp_config.get('sender')
            password = smtp_config.get('password')
            
            if username and password and server.has_extn('AUTH'):
                server.login(username, password)
            # server.login(smtp_config['sender'], smtp_config['password'])
            server.send_message(msg)  # ✅ Más seguro que sendmail()
        logger.info(f"✅ Email enviado a {msg['To']} | {subject}")
        return True
    except Exception as e:
        logger.error(f"❌ Error enviando email: {e}")
        return False