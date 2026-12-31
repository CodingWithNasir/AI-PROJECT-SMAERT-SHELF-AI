"""Inventory and notification endpoints shared by local and cloud workspaces."""

from datetime import date
from typing import Literal

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from src import workspace

router = APIRouter(prefix="/v1/workspace", tags=["Workspace"])


class InventoryRecord(BaseModel):
    fruit: Literal["apple", "banana", "orange"]
    quantity: int = Field(ge=0, le=1000000)
    freshness: Literal["fresh", "slightly_spoiled", "spoiled"]
    date_added: date
    low_threshold: int = Field(default=3, ge=0, le=1000000)


class NotificationAction(BaseModel):
    action: Literal["read", "read_all", "clear"]
    notification_id: int | None = None


class WasteRecord(BaseModel):
    fruit: Literal["apple", "banana", "orange"]
    quantity: int = Field(gt=0, le=1000000)
    recorded_date: date
    reason: Literal["spoilage", "damage", "other"]


@router.get("/waste")
def waste():
    return workspace.list_waste()


@router.post("/waste")
def add_waste(record: WasteRecord):
    return {"id": workspace.save_waste(record.model_dump(mode="json"))}


@router.get("/inventory")
def inventory():
    return workspace.list_inventory()


@router.post("/inventory")
def add_inventory(record: InventoryRecord):
    return {"id": workspace.save_inventory(record.model_dump(mode="json"))}


@router.put("/inventory/{record_id}")
def edit_inventory(record_id: int, record: InventoryRecord):
    try:
        return {"id": workspace.save_inventory(record.model_dump(mode="json"), record_id)}
    except KeyError as exc:
        raise HTTPException(404, "Inventory record not found.") from exc


@router.delete("/inventory/{record_id}")
def remove_inventory(record_id: int):
    try:
        workspace.delete_inventory(record_id)
    except KeyError as exc:
        raise HTTPException(404, "Inventory record not found.") from exc
    return {"deleted": record_id}


@router.get("/notifications")
def notifications():
    return workspace.list_notifications()


@router.post("/notifications/actions")
def notification_action(record: NotificationAction):
    if record.action == "read" and record.notification_id is None:
        raise HTTPException(400, "A notification ID is required.")
    workspace.update_notifications(record.action, record.notification_id)
    return {"status": "ok"}
