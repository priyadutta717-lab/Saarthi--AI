from fastapi import APIRouter, HTTPException
from typing import List, Optional
from datetime import datetime
from backend.models.schemas import (
    ReminderItem,
    ReminderCreate,
    ReminderUpdate
)
from backend.services.firebase_service import (
    get_reminders,
    add_reminder,
    update_reminder,
    delete_reminder
)

router = APIRouter(prefix="/api/reminders", tags=["Reminders & Notifications"])


@router.get("", response_model=List[ReminderItem])
def list_reminders(user_id: str = "caregiver_1"):
    return get_reminders(user_id)


@router.post("", response_model=ReminderItem)
def create_reminder(payload: ReminderCreate, user_id: str = "caregiver_1"):
    item = payload.model_dump()
    item["enabled"] = True
    item["taken"] = False
    item["takenAt"] = None
    created = add_reminder(item, user_id)
    return created


@router.post("/{reminder_id}/complete")
def complete_reminder(reminder_id: int):
    now_str = datetime.now().strftime("%I:%M %p")
    updated = update_reminder(reminder_id, {"taken": True, "takenAt": now_str})
    if not updated:
        raise HTTPException(status_code=404, detail="Reminder not found")
    return {"success": True, "message": "Reminder marked as completed", "reminder": updated}


@router.post("/{reminder_id}/dismiss")
def dismiss_reminder(reminder_id: int):
    updated = update_reminder(reminder_id, {"enabled": False})
    if not updated:
        raise HTTPException(status_code=404, detail="Reminder not found")
    return {"success": True, "message": "Reminder dismissed", "reminder": updated}


@router.put("/{reminder_id}")
def modify_reminder(reminder_id: int, payload: ReminderUpdate):
    updates = payload.model_dump(exclude_unset=True)
    updated = update_reminder(reminder_id, updates)
    if not updated:
        raise HTTPException(status_code=404, detail="Reminder not found")
    return {"success": True, "reminder": updated}


@router.delete("/{reminder_id}")
def remove_reminder(reminder_id: int):
    success = delete_reminder(reminder_id)
    if not success:
        raise HTTPException(status_code=404, detail="Reminder not found")
    return {"success": True, "message": "Reminder deleted successfully"}
