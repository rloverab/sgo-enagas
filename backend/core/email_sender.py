
from datetime import datetime
from email.mime.image import MIMEImage
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
import smtplib

from typing import List


class EmailSender:
    def __init__(self, _from:str, password:str, smtp_server:str, port: int):
        self.email = _from
        self.password = password
        self.smpt_server = smtp_server
        self.port = port

    def send_mail(self, to:List[str], subject:str, body_html: str = None, body_plain: str = None, banner_path: str = None, email:str = None,use_tls:bool = False) -> bool:
        message = MIMEMultipart("related")
        message["From"] = email if email else self.email
        message["To"] = to
        message["Subject"] = subject
        message["Date"] = datetime.now().strftime("%a, %d %b %Y %H:%M:%S %z")
        
        if body_html:
            message.attach(MIMEText(body_html, "html"))

        with open(banner_path, "rb") as img_file:
            img = MIMEImage(img_file.read())
            img.add_header("Content-ID", "<banner>")
            img.add_header("Content-Disposition", "inline", filename=img.get_filename())
            message.attach(img)
        
        if body_plain:
            message.attach(MIMEText(body_plain, "plain"))

        try:
            server = smtplib.SMTP(self.smpt_server, self.port)
            
            if use_tls:
                server.starttls()           

            server.login(self.email, self.password)
            server.sendmail(self.email, to, message.as_string())
            server.quit()
            return True
        
        except Exception as e:
            print(f"Error: {e}")
            return False     
