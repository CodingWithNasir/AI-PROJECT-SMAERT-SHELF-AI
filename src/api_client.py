"""HTTP client used by the Streamlit interface."""

import base64
from contextvars import ContextVar
import json
import os
from urllib.parse import urlsplit

import requests

API_URL = os.environ.get("SMART_SHELF_API_URL", "http://127.0.0.1:8000").rstrip("/")
_embedded_session = ContextVar("smartshelf_embedded_session", default=None)


def use_embedded(session_id):
    _embedded_session.set(session_id)


def embedded():
    return _embedded_session.get() is not None


class ApiError(RuntimeError):
    """An API request could not be completed."""


def request(method, path, **kwargs):
    if embedded():
        from src.embedded_api import request as local_request

        response = local_request(_embedded_session.get(), method, path, **kwargs)
        if not response.is_success:
            raise ApiError(f"API returned {response.status_code}: {response.text}")
        return response
    try:
        with requests.Session() as session:
            if urlsplit(API_URL).hostname in {"127.0.0.1", "localhost", "::1"}:
                session.trust_env = False
            response = session.request(method, API_URL + path, timeout=(5, 180), **kwargs)
    except requests.RequestException as exc:
        raise ApiError(f"Cannot reach FastAPI at {API_URL}. Start it with run.cmd.") from exc
    if not response.ok:
        try:
            detail = response.json().get("detail", response.reason)
        except ValueError:
            detail = response.reason
        raise ApiError(f"API returned {response.status_code}: {detail}")
    return response


def get_json(path):
    return request("GET", path).json()


def list_scans():
    records = get_json("/v1/scans")
    for record in records:
        record["thumbnail"] = base64.b64decode(record.pop("thumbnail_base64"))
    return records


def delete_scan(scan_id):
    request("DELETE", f"/v1/scans/{scan_id}")


def clear_scans():
    request("DELETE", "/v1/scans")


def predict(kind, filename, content, save=False):
    return request("POST", f"/v1/predictions/{kind}",
                   files={"file": (filename, content)}, params={"save": str(save).lower()}).json()


def chat_stream(message, conversation_id=None, mode="grounded"):
    """Read assistant events as the backend generates them."""
    if embedded():
        response = request("POST", "/v1/assistant/chat",
                           json={"message": message, "conversation_id": conversation_id, "mode": "grounded"})
        for line in response.iter_lines():
            if line:
                yield json.loads(line)
        return
    try:
        with requests.Session() as session:
            if urlsplit(API_URL).hostname in {"127.0.0.1", "localhost", "::1"}:
                session.trust_env = False
            with session.post(API_URL + "/v1/assistant/chat",
                              json={"message": message, "conversation_id": conversation_id, "mode": mode},
                              stream=True, timeout=(5, 240)) as response:
                if not response.ok:
                    raise ApiError(f"Assistant returned HTTP {response.status_code}.")
                for line in response.iter_lines(chunk_size=1):
                    if line:
                        yield json.loads(line)
    except (requests.RequestException, ValueError) as exc:
        raise ApiError("The assistant connection was interrupted. Reopen the conversation to view saved messages.") from exc
