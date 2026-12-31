"""Aggregate recorded scans for dashboard metrics and charts."""

from datetime import datetime

import pandas as pd

from src.config import CLASS_NAMES


def scans_frame(scans):
    """Convert scan records into a table with local timestamps."""
    columns = ["id", "created_at", "fruit", "fruit_confidence", "freshness", "confidence"]
    frame = pd.DataFrame([{key: row[key] for key in columns} for row in scans], columns=columns)
    if not frame.empty:
        frame["created_at"] = pd.to_datetime(frame["created_at"], utc=True).dt.tz_convert(None)
    return frame


def display_time(timestamp):
    """Format a stored UTC timestamp in the server's local time zone."""
    return datetime.fromisoformat(timestamp).astimezone().strftime("%b %d, %Y · %H:%M")


def summary(frame):
    """Calculate measured counts and average confidence from saved scans."""
    return {"total": len(frame), "fresh": int((frame["freshness"] == "fresh").sum()),
            "spoiled": int((frame["freshness"] == "spoiled").sum()),
            "average": float(frame.loc[frame["freshness"] != "unassessed", "confidence"].mean())
            if (frame["freshness"] != "unassessed").any() else None}


def freshness_counts(frame):
    """Return all freshness categories, including those with zero scans."""
    return frame["freshness"].value_counts().reindex(CLASS_NAMES, fill_value=0).rename_axis("freshness").reset_index(name="count")


def fruit_counts(frame):
    """Count scans by predicted fruit identity."""
    return frame["fruit"].value_counts().rename_axis("fruit").reset_index(name="count")


def weekly_counts(frame):
    """Group recorded detections by the Monday of their UTC week."""
    if frame.empty:
        return pd.DataFrame(columns=["week", "count"])
    weeks = frame["created_at"].dt.to_period("W-SUN").dt.start_time
    return weeks.value_counts().sort_index().rename_axis("week").reset_index(name="count")
