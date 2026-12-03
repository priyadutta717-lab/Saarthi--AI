from fastapi import APIRouter, Depends
from typing import Dict, Any
from backend.routers.auth import resolve_user_id
from backend.models.schemas import (
    FamilySummaryResponse,
    FamilySharingConsent,
    FamilyNudgeRequest
)
from backend.services.firebase_service import (
    store,
    get_user_profile,
    get_sleep_records,
    get_activity_records,
    get_reminders,
    get_family_consent,
    update_family_consent
)

router = APIRouter(prefix="/api/family", tags=["Consent-Based Family Dashboard"])


@router.get("/summary", response_model=FamilySummaryResponse)
def get_family_summary(user_id: str = Depends(resolve_user_id)):
    profile = get_user_profile(user_id) or {}
    consent_data = get_family_consent(user_id)
    consent = FamilySharingConsent(**consent_data)

    sleep_records = get_sleep_records(user_id)
    activity_records = get_activity_records(user_id)
    reminders = get_reminders(user_id)

    # Filtered metrics strictly adhering to consent
    shared_metrics: Dict[str, Any] = {}

    if consent.overallWellness:
        shared_metrics["overallWellness"] = {
            "status": "Stable & Active",
            "tag": "Doing Well 🌸"
        }

    if consent.sleep:
        latest_sleep = sleep_records[-1].get("duration_hours", 6.75) if sleep_records else 6.75
        shared_metrics["sleep"] = {
            "duration": f"{int(latest_sleep)}h {int((latest_sleep - int(latest_sleep))*60)}m",
            "quality": "Satisfactory"
        }

    if consent.activity:
        latest_steps = activity_records[-1].get("steps", 3850) if activity_records else 3850
        shared_metrics["steps"] = {
            "today": latest_steps,
            "goal": 6000
        }

    if consent.mood:
        shared_metrics["mood"] = {
            "current": "Good 🌸",
            "note": "Positive energy"
        }

    if consent.medicationDetails:
        taken_count = len([m for m in reminders if m.get("taken", False)])
        total_count = len(reminders)
        shared_metrics["medications"] = {
            "adherence": f"{taken_count}/{total_count} doses taken"
        }

    # Medical details & private health notes are strictly excluded unless explicitly consented
    if consent.privateHealthNotes and profile.get("conditions"):
        shared_metrics["healthNotes"] = {
            "summary": profile.get("conditions")
        }

    # Guardian Activity Feed
    activity_log = store.get_collection("guardianActivity") or []

    # Active Safe Alerts
    alerts = [
        {"title": "Morning Vitamin D3 Taken", "time": "08:02 AM", "type": "success"},
        {"title": "Hydration Reminder on Track", "time": "10:15 AM", "type": "info"}
    ]

    return {
        "caregiver": {
            "name": profile.get("name") or "Caregiver",
            "age": profile.get("age"),
            "relation": profile.get("guardianRelationship") or "Caregiver",
            "monitoredWithConsent": True
        },
        "consent": consent,
        "sharedMetrics": shared_metrics,
        "recentActivity": activity_log,
        "alerts": alerts
    }


@router.post("/consent")
def set_consent(payload: FamilySharingConsent, user_id: str = Depends(resolve_user_id)):
    consent_dict = payload.model_dump()
    updated = update_family_consent(consent_dict, user_id)
    return {
        "success": True,
        "message": "Family sharing consent updated successfully 💗",
        "consent": updated
    }


@router.post("/nudge")
def send_family_nudge(payload: FamilyNudgeRequest, user_id: str = Depends(resolve_user_id)):
    msg = payload.message or "Thinking of you, stay hydrated! 💗"
    profile = get_user_profile(user_id) or {}
    caregiver_name = profile.get("name") or "Caregiver"
    activity_log = store.get_collection("guardianActivity")
    new_activity = {
        "id": int(len(activity_log) + 1),
        "text": f"Love Note from {payload.sender}: '{msg}'",
        "time": "Just now",
        "type": "nudge"
    }
    store.add_item_to_list("guardianActivity", new_activity)
    return {
        "success": True,
        "message": f"Love note delivered to {caregiver_name}'s dashboard! 💗",
        "activity": new_activity
    }
