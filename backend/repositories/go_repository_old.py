from asyncio import run
from datetime import datetime, timezone
import os
from typing import Optional

from dotenv import load_dotenv


from core.couchdb_client import CouchDBClient
from models.go_form_01_model import GoForm01

# from backend.app.core.couchdb_client_old import CouchDBClient
# from backend.app.models.base_form_model import BaseForm
# from backend.app.models.go_form_01_model import GoForm01

# Carga automáticamente el .env
load_dotenv()


class GoRepository:
    _DB_GO = os.getenv("COUCHDB_GO_DBNAME")
    _OFFICE = "go"
    _IS_NOT_NULL = {"$gt": None}
    _IS_NULL = {"$eq": None}
    
    @classmethod
    def _create_form_response(cls,client: CouchDBClient, response: dict):
        run(
            client.create_document(
                database_name=cls._DB_GO,
                document=response
            )
        )

    @classmethod
    def update_form_response(cls, client: CouchDBClient, response: GoForm01):
        run(
            client.update_document(
                database_name=cls._DB_GO,
                updated_document=response.model_dump(by_alias=True)
            )
        )

    @classmethod
    def create_new_form_01(cls, client: CouchDBClient, attempts:Optional[int] = None):
        id = 1
        form = 1
        attempt = 0
        dt_utc = datetime.now(timezone.utc)
        dt_local = datetime.now()
        year = dt_local.year
        month = dt_local.month
        result = client.query_view(
            db_name=cls._DB_GO,
            design_doc="docs_by_id_prefix",
            view_name="by_id_components_count",
            params={
                "startkey": [cls._OFFICE.lower(),"form",f"{form:02d}",f"{year:04d}",f"{month:02d}"],
                "endkey": [cls._OFFICE.lower(),"form",f"{form:02d}",f"{year:04d}",f"{month:02d}",{}]
            }
            # startkey=[cls._OFFICE.lower(),"form",f"{form:02d}",f"{year:04d}",f"{month:02d}"],
            # endkey=[cls._OFFICE.lower(),"form",f"{form:02d}",f"{year:04d}",f"{month:02d}",{}]
        )

        try:
            print(result)
        except Exception as e:
            print(e)

        return result


        # if result["rows"] and len(result["rows"]) > 0:
        #     id = (result["rows"][0]["value"] + 1) if result["rows"][0]["value"] else 1

        # while True:
        #     base_id = f"{cls._OFFICE}-form-{form:02d}-{year}-{month:02d}"
        #     base_form = GoForm01(
        #         id=f"{base_id}-{id:03d}",
        #         docOffice=cls._OFFICE,
        #         docForm=form,
        #         docYear=year,
        #         docMonth=month,
        #         docId=id
        #     )  

        #     result = client.create_document(
        #         database_name=cls._DB_GO,
        #         # document=base_form.model_dump(exclude_none=True, exclude=["created_at","updated_at"], by_alias=True)
        #         document=base_form.model_dump(exclude_none=True, by_alias=True)
        #     )   

        #     try:
        #         base_form.rev = result["rev"]
        #         return GoForm01(**base_form.model_dump())
        #     except:
        #         attempt += 1
        #         id += 1

        #         if attempts and attempt >= attempts:
        #             return GoForm01()