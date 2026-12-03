from fastapi import APIRouter, Depends
from typing import Dict, Any, List, Optional
from backend.routers.auth import resolve_user_id
from backend.services.recommendation_engine import (
    generate_personalized_recommendations,
    generate_smart_reminders
)
from backend.services.firebase_service import (
    get_saved_recommendations,
    get_notifications
)

router = APIRouter(prefix="/api/recommendations", tags=["AI Recommendations"])


@router.get("/daily")
def get_daily_recommendations(user_id: str = Depends(resolve_user_id), language: str = "auto"):
    """
    Returns personalized, non-diagnostic wellness recommendations grounded in
    the caregiver's actual AI analysis metrics (CBI, Health Debt, Anomalies).
    """
    return generate_personalized_recommendations(user_id=user_id, language=language)


@router.post("/generate")
def generate_recommendations_endpoint(user_id: str = Depends(resolve_user_id), language: str = "auto"):
    """
    Forces generation of fresh recommendations using Gemini API and persists to Firestore.
    """
    return generate_personalized_recommendations(user_id=user_id, language=language)


@router.get("/smart-reminders")
def get_smart_reminders_endpoint(user_id: str = Depends(resolve_user_id)):
    """
    Generates intelligent dynamic reminders based on current health profile and gaps.
    """
    reminders = generate_smart_reminders(user_id=user_id)
    return {
        "success": True,
        "smartReminders": reminders
    }


@router.get("/history")
def get_recommendation_history(user_id: str = "caregiver_1"):
    """
    Retrieves historical recommendations saved in Firestore.
    """
    history = get_saved_recommendations(user_id=user_id)
    return {
        "success": True,
        "history": history
    }


@router.get("/notifications")
def list_notifications(user_id: str = "caregiver_1"):
    """
    Retrieves scheduled notifications and alerts for caregiver.
    """
    notifs = get_notifications(user_id=user_id)
    return {
        "success": True,
        "notifications": notifs
    }
