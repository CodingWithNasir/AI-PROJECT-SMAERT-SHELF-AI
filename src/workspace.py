"""Inventory and notifications stored alongside scans, with independent quantities."""

from contextlib import closing
from datetime import datetime, timezone

from src import history
from src.config import CLASS_NAMES

FRUITS = ("apple", "banana", "orange")


def now():
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def ensure_tables(connection):
    connection.execute("""CREATE TABLE IF NOT EXISTS inventory (
        id INTEGER PRIMARY KEY AUTOINCREMENT, fruit TEXT NOT NULL,
        quantity INTEGER NOT NULL CHECK(quantity >= 0), freshness TEXT NOT NULL,
        date_added TEXT NOT NULL, low_threshold INTEGER NOT NULL CHECK(low_threshold >= 0)
    )""")
    connection.execute("""CREATE TABLE IF NOT EXISTS notifications (
        id INTEGER PRIMARY KEY AUTOINCREMENT, created_at TEXT NOT NULL,
        kind TEXT NOT NULL, message TEXT NOT NULL, is_read INTEGER NOT NULL DEFAULT 0
    )""")
    connection.execute("""CREATE TABLE IF NOT EXISTS waste_log (
        id INTEGER PRIMARY KEY AUTOINCREMENT, fruit TEXT NOT NULL,
        quantity INTEGER NOT NULL CHECK(quantity > 0), recorded_date TEXT NOT NULL,
        reason TEXT NOT NULL
    )""")


def notify(connection, kind, message):
    ensure_tables(connection)
    connection.execute("INSERT INTO notifications(created_at, kind, message) VALUES (?, ?, ?)",
                       (now(), kind, message))


def list_inventory():
    with closing(history.connect()) as connection, connection:
        ensure_tables(connection)
        return [dict(row) for row in connection.execute("SELECT * FROM inventory ORDER BY date_added DESC, id DESC")]


def save_inventory(record, record_id=None):
    if record["fruit"] not in FRUITS or record["freshness"] not in CLASS_NAMES:
        raise ValueError("Choose a supported fruit and freshness status.")
    if record["quantity"] < 0 or record["low_threshold"] < 0:
        raise ValueError("Quantity and low stock threshold must be nonnegative.")
    fields = tuple(record[key] for key in ("fruit", "quantity", "freshness", "date_added", "low_threshold"))
    with closing(history.connect()) as connection, connection:
        ensure_tables(connection)
        if record_id is None:
            record_id = connection.execute(
                "INSERT INTO inventory(fruit, quantity, freshness, date_added, low_threshold) VALUES (?, ?, ?, ?, ?)",
                fields).lastrowid
            verb = "added"
        else:
            cursor = connection.execute(
                "UPDATE inventory SET fruit=?, quantity=?, freshness=?, date_added=?, low_threshold=? WHERE id=?",
                (*fields, record_id))
            if not cursor.rowcount:
                raise KeyError(record_id)
            verb = "updated"
        notify(connection, "inventory", f"Inventory {verb}: {record['fruit']} ({record['quantity']} units).")
        if record["quantity"] <= record["low_threshold"]:
            notify(connection, "low_stock", f"Low stock: {record['fruit']} has {record['quantity']} units.")
        if record["freshness"] in ("slightly_spoiled", "spoiled"):
            notify(connection, "spoilage", f"Inspect inventory: {record['fruit']} is marked {record['freshness'].replace('_', ' ')}.")
        return record_id


def delete_inventory(record_id):
    with closing(history.connect()) as connection, connection:
        ensure_tables(connection)
        cursor = connection.execute("DELETE FROM inventory WHERE id=?", (record_id,))
        if not cursor.rowcount:
            raise KeyError(record_id)
        notify(connection, "inventory", f"Inventory record #{record_id} removed.")


def list_notifications():
    with closing(history.connect()) as connection, connection:
        ensure_tables(connection)
        return [dict(row) for row in connection.execute("SELECT * FROM notifications ORDER BY id DESC")]


def update_notifications(action, notification_id=None):
    with closing(history.connect()) as connection, connection:
        ensure_tables(connection)
        if action == "read":
            connection.execute("UPDATE notifications SET is_read=1 WHERE id=?", (notification_id,))
        elif action == "read_all":
            connection.execute("UPDATE notifications SET is_read=1")
        elif action == "clear":
            connection.execute("DELETE FROM notifications")
        else:
            raise ValueError("Unknown notification action.")


def list_waste():
    with closing(history.connect()) as connection, connection:
        ensure_tables(connection)
        return [dict(row) for row in connection.execute("SELECT * FROM waste_log ORDER BY recorded_date DESC, id DESC")]


def save_waste(record):
    with closing(history.connect()) as connection, connection:
        ensure_tables(connection)
        cursor = connection.execute(
            "INSERT INTO waste_log(fruit, quantity, recorded_date, reason) VALUES (?, ?, ?, ?)",
            tuple(record[key] for key in ("fruit", "quantity", "recorded_date", "reason")))
        notify(connection, "activity", f"Recorded {record['quantity']} discarded units of {record['fruit']}.")
        return cursor.lastrowid
