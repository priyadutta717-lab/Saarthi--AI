from fastapi import APIRouter, Depends
from typing import Dict, Any, Optional
from backend.routers.auth import resolve_user_id
from backend.models.schemas import (
    CBIResponse,
    HealthDebtResponse,
    HealthDebtToggleRequest,
    AnomalyDetectionResponse
)
from backend.services.firebase_service import (
    store,
    get_sleep_records,
    get_activity_records,
    get_reminders,
    get_health_debt_tasks,
    toggle_health_debt_task
)
from backend.services.ai_analysis_engine import analyze_health_data
from backend.services.cbi_engine import calculate_cbi
from backend.services.health_debt_engine import calculate_health_debt
from backend.services.anomaly_engine import detect_lifestyle_anomalies

router = APIRouter(prefix="/api/analytics", tags=["AI & Lifestyle Analytics"])


@router.post("/run-analysis")
def run_full_analysis(user_id: str = Depends(resolve_user_id)):
    """
    Executes full AI Health Analysis pipeline (Pandas, NumPy, Scikit-learn Isolation Forest),
    updates CBI, Health Debt, Anomaly baselines, and persists history.
    """
    analysis = analyze_health_data(user_id)
    return {
        "success": True,
        "analysis": analysis
    }


@router.get("/cbi", response_model=CBIResponse)
def get_caregiver_burnout_index(user_id: str = Depends(resolve_user_id)):
    try:
        analysis = analyze_health_data(user_id)
        return analysis["cbi"]
    except Exception as e:
        print(f"[Analytics Warning] Fallback to standard CBI calculation: {e}")
        sleep_records = get_sleep_records(user_id)
        activity_records = get_activity_records(user_id)
        daily_records = store.get_collection("dailyRecords")
        daily = daily_records[0] if daily_records else {}
        return calculate_cbi(sleep_records, activity_records, daily)


@router.get("/health-debt", response_model=HealthDebtResponse)
def get_health_debt(user_id: str = Depends(resolve_user_id)):
    try:
        analysis = analyze_health_data(user_id)
        return analysis["healthDebt"]
    except Exception as e:
        print(f"[Analytics Warning] Fallback to standard Health Debt calculation: {e}")
        tasks = get_health_debt_tasks(user_id)
        medications = get_reminders(user_id)
        sleep_records = get_sleep_records(user_id)
        activity_records = get_activity_records(user_id)
        return calculate_health_debt(tasks, medications, sleep_records, activity_records)


@router.post("/health-debt/toggle")
def toggle_task(payload: HealthDebtToggleRequest, user_id: str = Depends(resolve_user_id)):
    updated = toggle_health_debt_task(payload.task_id, payload.completed)
    # Recalculate debt with full engine
    try:
        analysis = analyze_health_data(user_id)
        debt_result = analysis["healthDebt"]
    except Exception:
        tasks = get_health_debt_tasks(user_id)
        medications = get_reminders(user_id)
        sleep_records = get_sleep_records(user_id)
        activity_records = get_activity_records(user_id)
        debt_result = calculate_health_debt(tasks, medications, sleep_records, activity_records)

    return {
        "success": True,
        "updatedTask": updated,
        "healthDebt": debt_result
    }


@router.get("/anomalies", response_model=AnomalyDetectionResponse)
def get_anomalies(user_id: str = Depends(resolve_user_id)):
    try:
        analysis = analyze_health_data(user_id)
        return analysis["anomalies"]
    except Exception as e:
        print(f"[Analytics Warning] Fallback to standard anomaly detection: {e}")
        sleep_records = get_sleep_records(user_id)
        activity_records = get_activity_records(user_id)
        daily_records = store.get_collection("dailyRecords")
        return detect_lifestyle_anomalies(sleep_records, activity_records, daily_records)
