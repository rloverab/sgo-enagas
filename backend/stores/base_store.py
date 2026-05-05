import asyncio
from typing import Iterable

from backend.core.database.exceptions import Conflict, NotFound
from backend.core.database.manager import Database, database_manager as dbm
from backend.core.config import settings
from couchdb3.exceptions import ConflictError

class BaseStore:  # CRUD común
    def __init__(self):
        self._db:Database | None = None

    async def _get_db(self):
        """Helper para obtener la DB solo si es necesario"""
        if self._db is None:
            self._db = await dbm.get_database(settings.DB_NAME)
        return self._db

    async def save(self, doc):
        await self._get_db()
            
        loop = asyncio.get_running_loop()

        def _save_sync():
            try:
                return self._db.save(doc)
            except ConflictError:
                raise Conflict
            except Exception as e:
                raise
        
        return await loop.run_in_executor(None, _save_sync)
    
    async def get(self, doc_id: str):
        await self._get_db()

        loop = asyncio.get_running_loop()

        def _get_sync():
            doc = self._db.get(doc_id)

            if doc is None:
                raise NotFound
            
            return doc
        
        return await loop.run_in_executor(None, _get_sync)
    
    async def delete(self, doc_id):
        await self._get_db()

        loop = asyncio.get_running_loop()

        def _delete_sync():
            if not self._db.delete(self.get(doc_id)):
                raise NotFound

        return await loop.run_in_executor(None, _delete_sync)
    
    async def view(
            self,
            ddoc: str,
            view: str = None,
            *,
            partition: str = None,
            conflicts: bool = None,
            descending: bool = None,
            endkey: str = None,
            endkey_docid: str = None,
            group: bool = None,
            group_level: int = None,
            include_docs: bool = None,
            attachments: bool = None,
            att_encoding_info: bool = None,
            inclusive_end: bool = None,
            key: str = None,
            keys: Iterable[str] = None,
            limit: int = None,
            reduce: bool = None,
            skip: int = None,
            sort: bool = None,
            stable: bool = None,
            startkey: str = None,
            startkey_docid: str = None,
            update: str = None,
            update_seq: bool = None,
            **params
    ):
        await self._get_db()
        # self._db.f

        loop = asyncio.get_running_loop()

        def _view_sync():
            view_result = self._db.view(
                ddoc=ddoc,
                view=view,
                partition=partition,
                conflicts=conflicts,
                descending=descending,
                endkey=endkey,
                endkey_docid=endkey_docid,
                group=group,
                group_level=group_level,
                include_docs=include_docs,
                attachments=attachments,
                att_encoding_info=att_encoding_info,
                inclusive_end=inclusive_end,
                key=key,
                keys=keys,
                limit=limit,
                reduce=reduce,
                skip=skip,
                sort=sort,
                stable=stable,
                startkey=startkey,
                startkey_docid=startkey_docid,
                update=update,
                update_seq=update_seq,
                **params
            )

            return view_result.rows
        
        return await loop.run_in_executor(None, _view_sync)
    
    async def find(
        self,
        selector: dict,
        limit: int = 25,
        skip: int = 0,
        sort: list[dict] | None = None,
        fields: list[str] | None = None,
        use_index: str | list[str] = None,
        conflicts: bool = False,
        r: int = 1,
        bookmark: str = None,
        update: bool = True,
        stable: bool = None,
        execution_stats: bool = False,
        partition: str = None
    ) -> dict:
        await self._get_db()

        return self._db.find(
            selector=selector,
            limit=limit,
            skip=skip,
            sort=sort,
            fields=fields,
            use_index=use_index,
            conflicts=conflicts,
            r=r,
            bookmark=bookmark,
            update=update,
            stable=stable,
            execution_stats=execution_stats,
            partition=partition
        )
