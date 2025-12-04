from pydantic import BaseModel
from backend.core.database import database_manager as dbm
from backend.core.config import settings

class Test(BaseModel):
    type: str
    email: str


class UserRepository:
    def __init__(self):
        self._db = dbm.get_database(settings.DB_NAME)

    def get_user_by_email(self, email: str):
        
        results = self._db.query(
            name="users/users-by-email",
            wrapper=Test,
            # as_list=True,
            selector={"fields":["user","rloverab@gmail.com"]}
        )
        
        # print(results)
        # return results[0] if results else None
        return {"access_token": "ok"}


user_repository = UserRepository()