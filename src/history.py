"""Persist scan results and small image thumbnails in a local SQLite database."""

from contextlib import closing
from contextvars import ContextVar
from datetime import datetime, timezone
from io import BytesIO
import json
import os
from pathlib import Path
import sqlite3

from PIL import Image, ImageOps

from src.config import ROOT

DB_PATH = Path(os.environ.get("SMART_SHELF_DB_PATH", ROOT / "data" / "scans.sqlite3"))
DB_OVERRIDE = ContextVar("smartshelf_db_override", default=None)


def connect():
    """Open the database and create the scan table if needed."""
    path = DB_OVERRIDE.get() or DB_PATH
    path.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(path, timeout=10)
    connection.row_factory = sqlite3.Row
    connection.execute("""CREATE TABLE IF NOT EXISTS scans (
        id INTEGER PRIMARY KEY AUTOINCREMENT, created_at TEXT NOT NULL,
        fruit TEXT NOT NULL, fruit_confidence REAL NOT NULL, freshness TEXT NOT NULL,
        confidence REAL NOT NULL, probabilities TEXT NOT NULL, thumbnail BLOB NOT NULL
    )""")
    connection.commit()
    return connection


def make_thumbnail(content):
    """Create a small JPEG thumbnail without storing the original upload."""
    with Image.open(BytesIO(content)) as image:
        image = ImageOps.exif_transpose(image).convert("RGB")
        image.thumbnail((320, 320))
        output = BytesIO()
        image.save(output, format="JPEG", quality=80)
        return output.getvalue()


def save_scan(content, freshness_result, fruit_result):
    """Save genuine model outputs and return the new scan ID."""
    thumbnail = make_thumbnail(content)
    timestamp = datetime.now(timezone.utc).isoformat(timespec="seconds")
    with closing(connect()) as connection, connection:
        cursor = connection.execute("""INSERT INTO scans
            (created_at, fruit, fruit_confidence, freshness, confidence, probabilities, thumbnail)
            VALUES (?, ?, ?, ?, ?, ?, ?)""", (timestamp, fruit_result["label"],
            fruit_result["confidence"], freshness_result["label"], freshness_result["confidence"],
            json.dumps(freshness_result["top_predictions"]), thumbnail))
        from src.workspace import notify
        notify(connection, "scan", f"Scan saved: {fruit_result['label']}.")
        if freshness_result["label"] in ("slightly_spoiled", "spoiled"):
            notify(connection, "spoilage", f"Inspect scan: {fruit_result['label']} was classified {freshness_result['label'].replace('_', ' ')}.")
        return cursor.lastrowid


def save_identification(content, item_result):
    """Save an item identification without claiming a freshness assessment."""
    return save_scan(content, {"label": "unassessed", "confidence": 0.0,
                               "top_predictions": []}, item_result)


def list_scans():
    """Return scans from newest to oldest, including their thumbnails."""
    with closing(connect()) as connection:
        return [dict(row) for row in connection.execute("SELECT * FROM scans ORDER BY id DESC")]


def delete_scan(scan_id):
    """Delete a single scan by ID."""
    with closing(connect()) as connection, connection:
        connection.execute("DELETE FROM scans WHERE id = ?", (scan_id,))


def clear_scans():
    """Delete all stored scans."""
    with closing(connect()) as connection, connection:
        connection.execute("DELETE FROM scans")
