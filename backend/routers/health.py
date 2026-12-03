from fastapi import APIRouter
from typing import List, Dict, Any
from backend.models.schemas import (
    SleepRecordCreate,
    ActivityRecordCreate,
    DailyRoutineCreate
)
from backend.services.firebase_service import (
    store,
    get_sleep_records,
    add_sleep_record,
    get_activity_records,
    add_activity_record
)

router = APIRouter(prefix="/api/health", tags=["Health Monitoring Module"])


@router.get("/sleep")
def get_sleep_history(user_id: str = "caregiver_1"):
    return get_sleep_records(user_id)


@router.post("/sleep")
def record_sleep(payload: SleepRecordCreate, user_id: str = "caregiver_1"):
    record = payload.model_dump()
    created = add_sleep_record(record, user_id)
    return {"success": True, "record": created}


@router.get("/activity")
def get_activity_history(user_id: str = "caregiver_1"):
    return get_activity_records(user_id)


@router.post("/activity")
def record_activity(payload: ActivityRecordCreate, user_id: str = "caregiver_1"):
    record = payload.model_dump()
    created = add_activity_record(record, user_id)
    return {"success": True, "record": created}


@router.get("/daily")
def get_daily_routine(user_id: str = "caregiver_1"):
    daily_records = store.get_collection("dailyRecords")
    if daily_records:
        return daily_records[0]
    return {
        "date": "Today",
        "stress_level": "Low",
        "stress_note": "Keep it up! 💗",
        "mood": "Good",
        "mood_note": "You're doing great!",
        "work_hours": 6.0,
        "chores_hours": 3.5
    }


@router.post("/daily")
def update_daily_routine(payload: DailyRoutineCreate, user_id: str = "caregiver_1"):
    record = payload.model_dump()
    record["userId"] = user_id
    updated = store.add_item_to_list("dailyRecords", record)
    return {"success": True, "record": updated}


@router.get("/metrics")
def get_unified_metrics(user_id: str = "caregiver_1"):
    sleep_records = get_sleep_records(user_id)
    activity_records = get_activity_records(user_id)
    daily = get_daily_routine(user_id)

    # Format steps history for Recharts
    steps_history = [
        {"day": r.get("date", "Day"), "value": r.get("steps", 3500)}
        for r in activity_records[-7:]
    ]
    latest_steps = activity_records[-1].get("steps", 3850) if activity_records else 3850

    # Format sleep history for Recharts
    sleep_history = [
        {"day": r.get("date", "Day"), "value": r.get("duration_hours", 6.5)}
        for r in sleep_records[-7:]
    ]
    latest_sleep = sleep_records[-1].get("duration_hours", 6.75) if sleep_records else 6.75
    hours_int = int(latest_sleep)
    mins_int = int(round((latest_sleep - hours_int) * 60))

    return {
        "steps": {
            "today": latest_steps,
            "goal": 6000,
            "status": "Good",
            "history": steps_history
        },
        "sleep": {
            "duration": f"{hours_int}h {mins_int}m",
            "status": "Satisfactory" if latest_sleep >= 6.5 else "Incomplete",
            "history": sleep_history
        },
        "stress": {
            "level": daily.get("stress_level", "Low"),
            "note": daily.get("stress_note", "Calm and steady 💗")
        },
        "mood": {
            "current": daily.get("mood", "Good"),
            "note": daily.get("mood_note", "Positive mindset 🌸")
        }
    }
