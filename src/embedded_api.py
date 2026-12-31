"""Run the existing API inside Streamlit Community Cloud."""

from functools import lru_cache
import asyncio
from pathlib import Path
from tempfile import gettempdir

import httpx

from src.history import DB_OVERRIDE


@lru_cache(maxsize=1)
def application():
    from backend.main import app

    return app


class SessionApp:
    """Keep scan history and conversations separate for each browser session."""

    def __init__(self, session_id):
        self.db = Path(gettempdir()) / "smartshelf" / session_id / "session.sqlite3"

    async def __call__(self, scope, receive, send):
        token = DB_OVERRIDE.set(self.db)
        try:
            await application()(scope, receive, send)
        finally:
            DB_OVERRIDE.reset(token)


def request(session_id, method, path, **kwargs):
    async def send():
        transport = httpx.ASGITransport(app=SessionApp(session_id), raise_app_exceptions=False)
        async with httpx.AsyncClient(transport=transport, base_url="http://workspace") as client:
            return await client.request(method, path, **kwargs)

    return asyncio.run(send())
