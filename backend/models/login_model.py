from pydantic import BaseModel


class Login(BaseModel):
    access_token: str = ''