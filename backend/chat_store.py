"""Persistent conversations and message feedback in the local SQLite database."""

from contextlib import closing
from datetime import datetime, timezone
import json
from uuid import uuid4

from src.history import connect


def now():
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def connection():
    db = connect()
    db.executescript("""
        CREATE TABLE IF NOT EXISTS conversations (
            id TEXT PRIMARY KEY, title TEXT NOT NULL, updated_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS messages (
            id TEXT PRIMARY KEY, conversation_id TEXT NOT NULL,
            role TEXT NOT NULL, content TEXT NOT NULL, sources TEXT NOT NULL,
            mode TEXT NOT NULL, feedback INTEGER, created_at TEXT NOT NULL
        );
        CREATE INDEX IF NOT EXISTS messages_conversation ON messages(conversation_id);
    """)
    return db


def create_conversation(title="New conversation"):
    chat_id = uuid4().hex
    with closing(connection()) as db, db:
        db.execute("INSERT INTO conversations VALUES (?, ?, ?)", (chat_id, title[:80], now()))
    return chat_id


def conversations():
    with closing(connection()) as db:
        return [dict(row) for row in db.execute(
            "SELECT * FROM conversations ORDER BY updated_at DESC, rowid DESC")]


def messages(chat_id):
    with closing(connection()) as db:
        rows = db.execute("SELECT * FROM messages WHERE conversation_id = ? ORDER BY rowid", (chat_id,))
        result = [dict(row) for row in rows]
    for row in result:
        row["sources"] = json.loads(row["sources"])
    return result


def exists(chat_id):
    with closing(connection()) as db:
        return db.execute("SELECT 1 FROM conversations WHERE id = ?", (chat_id,)).fetchone() is not None


def add_message(chat_id, role, content, sources=None, mode=""):
    message_id = uuid4().hex
    with closing(connection()) as db, db:
        db.execute("INSERT INTO messages VALUES (?, ?, ?, ?, ?, ?, NULL, ?)",
                   (message_id, chat_id, role, content, json.dumps(sources or []), mode, now()))
        db.execute("UPDATE conversations SET updated_at = ? WHERE id = ?", (now(), chat_id))
    return message_id


def delete_conversation(chat_id):
    with closing(connection()) as db, db:
        db.execute("DELETE FROM messages WHERE conversation_id = ?", (chat_id,))
        db.execute("DELETE FROM conversations WHERE id = ?", (chat_id,))


def feedback(message_id, rating):
    with closing(connection()) as db, db:
        cursor = db.execute("UPDATE messages SET feedback = ? WHERE id = ? AND role = 'assistant'",
                            (rating, message_id))
        return cursor.rowcount > 0
