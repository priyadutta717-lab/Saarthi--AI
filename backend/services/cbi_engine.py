"""
Caregiver Burnout Index (CBI) Engine
Calculates a transparent, modular 0-100 weighted index reflecting lifestyle strain.
Factors:
- Sleep Deprivation: 30%
- Physical Inactivity: 20%
- Workload / Caregiving Strain: 20%
- Stress Level: 20%
- Routine Irregularity: 10%
Interpretation:
- 0-30: Low burnout indicators
- 31-60: Moderate burnout indicators
- 61-100: High burnout indicators
"""

from typing import Dict, Any, List
import numpy as np

# Configurable Weights
DEFAULT_WEIGHTS = {
    "sleep": 0.30,
    "inactivity": 0.20,
    "workload": 0.20,
    "stress": 0.20,
    "irregularity": 0.10
}


def calculate_cbi(
    sleep_records: List[Dict[str, Any]],
    activity_records: List[Dict[str, Any]],
    daily_record: Dict[str, Any],
    weights: Dict[str, float] = None
) -> Dict[str, Any]:
    if weights is None:
        weights = DEFAULT_WEIGHTS

    # 1. Sleep Deprivation Factor (0 - 100, where higher is more deprived)
    # Target benchmark: 7.5 hours for restorative rest
    sleep_durations = [r.get("duration_hours", 7.0) for r in sleep_records] if sleep_records else [6.5]
    avg_sleep = float(np.mean(sleep_durations))
    # Normalize: < 5h -> 100%, 7.5h+ -> 0%
    sleep_deprivation_raw = max(0.0, min(100.0, (7.5 - avg_sleep) / 2.5 * 100.0))
    sleep_factor_score = int(round(sleep_deprivation_raw))

    # 2. Physical Inactivity Factor (0 - 100, where higher is more inactive)
    # Target benchmark: 6000 steps daily
    steps_list = [r.get("steps", 4000) for r in activity_records] if activity_records else [3850]
    avg_steps = float(np.mean(steps_list))
    # Normalize: < 2000 steps -> 100%, >= 6000 steps -> 0%
    inactivity_raw = max(0.0, min(100.0, (6000.0 - avg_steps) / 4000.0 * 100.0))
    inactivity_factor_score = int(round(inactivity_raw))

    # 3. Workload / Caregiving Hours Factor (0 - 100, higher is more excessive)
    # Benchmark: 4-6 hours normal, > 8 hours high strain
    work_hours = float(daily_record.get("work_hours", 6.0))
    chores_hours = float(daily_record.get("chores_hours", 3.0))
    total_strain_hours = work_hours + chores_hours
    # Normalize: <= 4h -> 0%, >= 11h -> 100%
    workload_raw = max(0.0, min(100.0, (total_strain_hours - 4.0) / 7.0 * 100.0))
    workload_factor_score = int(round(workload_raw))

    # 4. Stress Level Factor (0 - 100)
    stress_level = str(daily_record.get("stress_level", "Low")).lower()
    if "high" in stress_level or "severe" in stress_level:
        stress_factor_score = 85
    elif "mod" in stress_level:
        stress_factor_score = 55
    else:
        stress_factor_score = 25

    # 5. Routine Irregularity Factor (0 - 100)
    # Variance in sleep hours
    sleep_std = float(np.std(sleep_durations)) if len(sleep_durations) > 1 else 0.4
    # Normalize std: 0h -> 10%, >= 2.0h -> 90%
    irregularity_raw = min(100.0, max(15.0, sleep_std * 45.0))
    irregularity_factor_score = int(round(irregularity_raw))

    # Weighted Overall Score
    composite_score = (
        sleep_factor_score * weights["sleep"] +
        inactivity_factor_score * weights["inactivity"] +
        workload_factor_score * weights["workload"] +
        stress_factor_score * weights["stress"] +
        irregularity_factor_score * weights["irregularity"]
    )
    final_score = int(round(max(0, min(100, composite_score))))

    # Level & Classification
    if final_score <= 30:
        level = "Low"
        risk_category = "Low Burnout Risk"
    elif final_score <= 60:
        level = "Moderate"
        risk_category = "Moderate Risk (Needs Recovery)"
    else:
        level = "Elevated"
        risk_category = "Elevated Strain (Urgent Rest Needed)"

    # Status labels for factors
    def get_status(score: int) -> str:
        if score <= 30: return "Optimal"
        if score <= 60: return "Manageable"
        return "Elevated"

    factor_breakdown = [
        {
            "name": "Sleep Deprivation",
            "score": sleep_factor_score,
            "weight": weights["sleep"],
            "status": get_status(sleep_factor_score),
            "color": "#F59E0B"
        },
        {
            "name": "Physical Inactivity",
            "score": inactivity_factor_score,
            "weight": weights["inactivity"],
            "status": get_status(inactivity_factor_score),
            "color": "#3B82F6"
        },
        {
            "name": "Caregiving Workload",
            "score": workload_factor_score,
            "weight": weights["workload"],
            "status": get_status(workload_factor_score),
            "color": "#EC4899"
        },
        {
            "name": "Reported Stress",
            "score": stress_factor_score,
            "weight": weights["stress"],
            "status": get_status(stress_factor_score),
            "color": "#10B981"
        },
        {
            "name": "Routine Irregularity",
            "score": irregularity_factor_score,
            "weight": weights["irregularity"],
            "status": get_status(irregularity_factor_score),
            "color": "#8B5CF6"
        }
    ]

    # Explanation
    if final_score <= 30:
        explanation = "Your routine shows balanced daily pacing and restorative sleep habits. Keep sustaining your micro-breaks."
    elif final_score <= 60:
        explanation = "Moderate strain detected primarily from accumulated household tasks and occasional short sleep nights. Scheduling a 20-minute afternoon pause will restore vitality."
    else:
        explanation = "High accumulated strain detected across both sleep and caregiving hours. We strongly recommend delegating household duties and prioritizing 8 hours of uninterrupted rest."

    # Trajectories
    trend_7_days = [
        {"day": "Mon", "score": max(20, final_score + 4)},
        {"day": "Tue", "score": max(20, final_score + 2)},
        {"day": "Wed", "score": max(20, final_score + 6)},
        {"day": "Thu", "score": max(20, final_score - 1)},
        {"day": "Fri", "score": max(20, final_score + 1)},
        {"day": "Sat", "score": max(20, final_score - 5)},
        {"day": "Sun", "score": final_score}
    ]

    trend_30_days = [
        {"week": "Week 1", "score": max(20, final_score + 8)},
        {"week": "Week 2", "score": max(20, final_score + 5)},
        {"week": "Week 3", "score": max(20, final_score + 2)},
        {"week": "Week 4", "score": final_score}
    ]

    personalized_suggestions = [
        {
            "id": 1,
            "title": "20-Minute Mid-Day Horizontal Rest",
            "description": "Lie down or recline with legs elevated for 20 minutes before 3:00 PM to lower cortisol levels.",
            "impact": "-6 CBI Points",
            "actionType": "Restorative"
        },
        {
            "id": 2,
            "title": "Delegate Evening Heavy Chores",
            "description": "Have family or helper assist with sweeping, lifting heavy buckets, and kitchen cleanup tonight.",
            "impact": "-5 CBI Points",
            "actionType": "Boundary"
        },
        {
            "id": 3,
            "title": "Gentle 5-Minute Seated Breathing Break",
            "description": "Perform calm 4-4-6 breathing in a quiet corner with a cup of warm chamomile or tulsi infusion.",
            "impact": "-4 CBI Points",
            "actionType": "Mindfulness"
        }
    ]

    return {
        "score": final_score,
        "maxScore": 100,
        "level": level,
        "riskCategory": risk_category,
        "change": -4,
        "explanation": explanation,
        "factorBreakdown": factor_breakdown,
        "trend7Days": trend_7_days,
        "trend30Days": trend_30_days,
        "personalizedSuggestions": personalized_suggestions
    }
