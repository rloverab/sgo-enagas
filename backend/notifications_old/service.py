from datetime import datetime
from email.mime.image import MIMEImage
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.utils import formatdate
import logging
from pathlib import Path
import smtplib

from backend.core.config import settings

logger = logging.getLogger(__name__)

class EmailService:
    def __init__(self):
        self.sender = settings.EMAIL_USERNAME
        self.password = settings.EMAIL_PASSWORD
        self.smpt = settings.EMAIL_HOST
        self.port = settings.EMAIL_PORT

    def send(
            self,
            to: str | list[str],
            subject: str,
            html_content: str,
            plain_text: str | None = None,
            banner_path: str | None = None
    ) -> bool:
        recipients = [to] if isinstance(to, str) else to
        msg = MIMEMultipart("related")
        msg["From"] = self.sender
        msg["To"] = ", ".join(recipients)
        msg["Subject"] = subject
        msg["Date"] = formatdate(localtime=True)

        msg_alt = MIMEMultipart('alternative')
        msg.attach(msg_alt)

        if plain_text:
            msg_alt.attach(MIMEText(plain_text, 'plain'))
        else:
            msg_alt.attach(MIMEText(html_content, 'html'))

        # msg.attach(MIMEText(html_content, "html"))
        # if plain_text:
        #     msg.attach(MIMEText(plain_text, "plain"))

        banner = banner_path or settings.EMAIL_DEFAULT_BANNER_PATH
        if Path(banner).exists():
            with open(banner, "rb") as f:
                img = MIMEImage(f.read())
                img.add_header("Content_ID", "<banner>")
                img.add_header("Content-Disposition", "inline")
                img.attach(img)

        try:
            with smtplib.SMTP(self.smpt, self.port) as server:
                if settings.EMAIL_USE_TLS:
                    server.starttls()
                server.login(self.sender, self.password)
                server.sendmail(self.sender, recipients, msg.as_string(subject))
            logger.info(f"Email enviado a {recipients} | Asunto: {subject}")
            return True
        except Exception as e:
            logger.error(f"Error enviado email a {recipients}: {e}")
            return False

email_service = EmailService()

        