import time
import uuid
from typing import Optional, Dict, Any
from fastapi import APIRouter, HTTPException, Header, Depends
from backend.models.schemas import (
    UserRegisterRequest,
    UserLoginRequest,
    UserProfileUpdate,
)
from backend.services.firebase_service import (
    store,
    get_user_profile,
    update_user_profile,
    update_family_consent,
)

router = APIRouter(prefix="/api/auth", tags=["Authentication & Profile"])


def resolve_user_id(
    authorization: Optional[str] = Header(default=None),
    user_id: Optional[str] = None
) -> str:
    """
    Extracts authenticated user_id from Bearer token (token_<user_id>).
    Enforces user isolation when a token is present.
    """
    token_uid = None
    if authorization and authorization.startswith("Bearer "):
        token = authorization.split(" ", 1)[1].strip()
        if token.startswith("token_") and len(token) > 6:
            token_uid = token[len("token_"):]

    if token_uid:
        # Prevent accessing another user's private health profile
        if user_id and user_id != "caregiver_1" and user_id != token_uid:
            raise HTTPException(
                status_code=403,
                detail="Access denied: cannot access another user's health profile."
            )
        return token_uid

    if user_id:
        return user_id

    session = store.get_document("session", "current_user")
    if session and session.get("userId"):
        return session["userId"]
    return "caregiver_1"


def calculate_completion_percent(profile: Dict[str, Any]) -> int:
    """Computes profile completion percentage across required wellness sections."""
    if not profile:
        return 0
    checks = [
        bool(profile.get("name")),
        profile.get("age") is not None,
        profile.get("heightCm") is not None or bool(profile.get("height")),
        profile.get("weightKg") is not None or bool(profile.get("weight")),
        profile.get("avgSleepHours") is not None,
        bool(profile.get("physicalActivityLevel") or profile.get("activityLevel")),
        profile.get("dailyWorkloadHours") is not None or profile.get("workHours") is not None,
        bool(profile.get("stressLevel")),
        bool(profile.get("wellnessGoals")),
        bool(profile.get("privacyConsentGiven")),
    ]
    completed_count = sum(1 for c in checks if c)
    return int(round((completed_count / len(checks)) * 100))


def _seed_user_baseline_from_onboarding(user_id: str, profile: Dict[str, Any]):
    """
    Creates initial user-specific baseline records from their actual onboarding
    lifestyle inputs (no hardcoded dummy values from caregiver_1).
    """
    avg_sleep = float(profile.get("avgSleepHours") or 7.0)
    activity_level = str(profile.get("physicalActivityLevel") or "Moderate").lower()
    if "sedentary" in activity_level or "low" in activity_level:
        est_steps = 2500
        est_mins = 15
    elif "very" in activity_level or "high" in activity_level:
        est_steps = 7500
        est_mins = 50
    elif "light" in activity_level:
        est_steps = 4000
        est_mins = 25
    else:
        est_steps = 5500
        est_mins = 35

    work_hours = float(profile.get("dailyWorkloadHours") if profile.get("dailyWorkloadHours") is not None else (profile.get("workHours") or 6.0))
    stress_level = profile.get("stressLevel") or "Moderate"

    # Sleep baseline record for this user
    existing_sleep = [r for r in (store.get_collection("sleepRecords") or []) if r.get("userId") == user_id]
    if not existing_sleep:
        quality = "Good" if avg_sleep >= 7.0 else ("Fair" if avg_sleep >= 5.5 else "Poor")
        store.add_item_to_list("sleepRecords", {
            "id": f"sl_{user_id}_1",
            "userId": user_id,
            "date": "Baseline",
            "duration_hours": avg_sleep,
            "quality": quality
        })

    # Activity baseline record for this user
    existing_act = [r for r in (store.get_collection("activityRecords") or []) if r.get("userId") == user_id]
    if not existing_act:
        store.add_item_to_list("activityRecords", {
            "id": f"act_{user_id}_1",
            "userId": user_id,
            "date": "Baseline",
            "steps": est_steps,
            "active_minutes": est_mins
        })

    # Daily record for this user
    existing_daily = [r for r in (store.get_collection("dailyRecords") or []) if r.get("userId") == user_id]
    if not existing_daily:
        store.add_item_to_list("dailyRecords", {
            "id": f"dr_{user_id}_1",
            "userId": user_id,
            "date": "Today",
            "stress_level": stress_level,
            "work_hours": work_hours,
            "chores_hours": 2.0,
            "mood": "Good" if stress_level.lower() == "low" else "Tired"
        })

    # Personalized health debt tasks based on goals
    existing_tasks = [t for t in (store.get_collection("healthDebtTasks") or []) if t.get("userId") == user_id]
    if not existing_tasks:
        goals = profile.get("wellnessGoals") or []
        tasks_to_add = [
            {"id": int(time.time() * 1000) + 1, "userId": user_id, "category": "Sleep", "text": f"Aim for {max(7.0, avg_sleep):.1f}h restful sleep tonight", "impact": "-6% Debt", "completed": False},
            {"id": int(time.time() * 1000) + 2, "userId": user_id, "category": "Activity", "text": "Take a 10-minute gentle walk or seated stretch break", "impact": "-4% Debt", "completed": False},
            {"id": int(time.time() * 1000) + 3, "userId": user_id, "category": "Hydration", "text": "Stay hydrated with 6–8 glasses of water today", "impact": "-3% Debt", "completed": False},
        ]
        if any("stress" in g.lower() for g in goals):
            tasks_to_add.append({"id": int(time.time() * 1000) + 4, "userId": user_id, "category": "Mindfulness", "text": "Practice 5 minutes of calm breathing", "impact": "-5% Debt", "completed": False})
        for t in tasks_to_add:
            store.add_item_to_list("healthDebtTasks", t)


@router.post("/register")
def register_user(payload: UserRegisterRequest):
    users = store.get_collection("users")
    # Check if email already exists
    if isinstance(users, dict):
        for uid, u in users.items():
            if u.get("email", "").lower() == payload.email.strip().lower():
                raise HTTPException(status_code=400, detail="An account with this email already exists. Please log in.")

    user_id = f"{payload.role}_{uuid.uuid4().hex[:8]}"
    clean_name = payload.name.strip() if payload.name else "Caregiver"
    user_data = {
        "id": user_id,
        "email": payload.email.strip(),
        "name": clean_name,
        "role": payload.role,
        "password_hash": payload.password
    }
    store.set_document("users", user_id, user_data)

    # Initialize empty/incomplete health profile (NO dummy health data)
    profile_data = {
        "id": user_id,
        "userId": user_id,
        "name": clean_name,
        "role": "Caregiver" if payload.role == "caregiver" else "Guardian",
        "email": payload.email.strip(),
        "age": None,
        "dateOfBirth": None,
        "gender": None,
        "biologicalSex": None,
        "height": None,
        "heightCm": None,
        "weight": None,
        "weightKg": None,
        "bloodGroup": None,
        "activityLevel": None,
        "conditions": None,
        "medicalConditions": [],
        "otherMedicalCondition": None,
        "chronicConditions": [],
        "allergies": None,
        "currentMedications": None,
        "medicalHistory": None,
        "physicalLimitations": None,
        "medicationsCount": 0,
        "avgSleepHours": None,
        "physicalActivityLevel": None,
        "dailyWorkloadHours": None,
        "workHours": None,
        "stressLevel": None,
        "waterIntakeGlasses": None,
        "dailyRoutine": None,
        "wellnessGoals": [],
        "customWellnessGoal": None,
        "preferredLanguage": "en",
        "privacyConsentGiven": False,
        "profileCompleted": True if payload.role == "guardian" else False,
        "profileCompletionPercent": 100 if payload.role == "guardian" else 10,
        "onboardingStep": 1,
        "createdAt": int(time.time() * 1000)
    }
    update_user_profile(user_id, profile_data)

    # Record active session
    store.set_document("session", "current_user", {
        "userId": user_id,
        "name": clean_name,
        "email": payload.email.strip(),
        "role": payload.role
    })

    return {
        "success": True,
        "message": "User registered successfully",
        "user": {k: v for k, v in user_data.items() if k != "password_hash"},
        "profile": profile_data,
        "profileCompleted": profile_data["profileCompleted"],
        "token": f"token_{user_id}"
    }


@router.post("/login")
def login_user(payload: UserLoginRequest):
    users = store.get_collection("users")
    user = None

    if isinstance(users, dict):
        for uid, u in users.items():
            if u.get("email", "").lower() == payload.email.strip().lower():
                user = u
                break
    elif isinstance(users, list):
        for u in users:
            if u.get("email", "").lower() == payload.email.strip().lower():
                user = u
                break

    # Demo account shortcut support
    if not user:
        if payload.email.strip().lower() in ["caregiver@saarthi.demo", "meena.ji@saarthi.care"]:
            user = store.get_document("users", "caregiver_1") or {
                "id": "caregiver_1",
                "email": payload.email.strip(),
                "name": "Meena ji",
                "role": "caregiver"
            }
        elif payload.email.strip().lower() == "guardian@saarthi.demo":
            user = store.get_document("users", "guardian_1") or {
                "id": "guardian_1",
                "email": payload.email.strip(),
                "name": "Priya",
                "role": "guardian"
            }
        else:
            role = payload.role or ("guardian" if "guardian" in payload.email.lower() else "caregiver")
            user_id = f"{role}_{uuid.uuid4().hex[:8]}"
            user = {
                "id": user_id,
                "email": payload.email.strip(),
                "name": "Priya" if role == "guardian" else "Caregiver",
                "role": role
            }
            store.set_document("users", user_id, user)

    user_id = user.get("id", "caregiver_1")
    profile = get_user_profile(user_id)
    if not profile:
        profile = {
            "id": user_id,
            "userId": user_id,
            "name": user.get("name") or "Caregiver",
            "role": "Guardian" if user.get("role") == "guardian" else "Caregiver",
            "email": user.get("email") or payload.email.strip(),
            "profileCompleted": True if user.get("role") == "guardian" else False,
            "profileCompletionPercent": 100 if user.get("role") == "guardian" else 10
        }
        update_user_profile(user_id, profile)

    if "profileCompleted" not in profile:
        profile["profileCompleted"] = user_id == "caregiver_1" or user.get("role") == "guardian"
    profile["profileCompletionPercent"] = calculate_completion_percent(profile) if not profile.get("profileCompleted") else 100

    store.set_document("session", "current_user", {
        "userId": user_id,
        "name": profile.get("name", user.get("name")),
        "email": payload.email.strip(),
        "role": user.get("role", "caregiver")
    })

    return {
        "success": True,
        "message": "Login successful",
        "user": {k: v for k, v in user.items() if k != "password_hash"},
        "profile": profile,
        "profileCompleted": bool(profile.get("profileCompleted", False)),
        "token": f"token_{user_id}"
    }


@router.get("/profile")
def get_profile(uid: str = Depends(resolve_user_id)):
    profile = get_user_profile(uid)
    if not profile:
        return {
            "id": uid,
            "userId": uid,
            "profileCompleted": False,
            "profileCompletionPercent": 0
        }
    if "profileCompleted" not in profile:
        profile["profileCompleted"] = (uid == "caregiver_1")
    profile["profileCompletionPercent"] = 100 if profile.get("profileCompleted") else calculate_completion_percent(profile)
    return profile


@router.put("/profile")
def update_profile(payload: UserProfileUpdate, uid: str = Depends(resolve_user_id)):
    fields = payload.model_dump(exclude_unset=True)

    # Normalize formatted height/weight strings when numeric cm/kg are provided
    if fields.get("heightCm") is not None:
        fields["height"] = f"{round(float(fields['heightCm']), 1):g} cm"
    if fields.get("weightKg") is not None:
        fields["weight"] = f"{round(float(fields['weightKg']), 1):g} kg"
    if fields.get("dailyWorkloadHours") is not None:
        fields["workHours"] = float(fields["dailyWorkloadHours"])
    if fields.get("biologicalSex") and not fields.get("gender"):
        fields["gender"] = fields["biologicalSex"]

    # Build readable conditions summary if medicalConditions list is provided
    if "medicalConditions" in fields:
        cond_list = [c for c in (fields.get("medicalConditions") or []) if c and c != "None"]
        if fields.get("otherMedicalCondition"):
            cond_list.append(fields["otherMedicalCondition"].strip())
        fields["conditions"] = ", ".join(cond_list) if cond_list else "None reported"

    # Extract family sharing consent if included
    consent_update = fields.pop("familySharingConsent", None)
    if consent_update and isinstance(consent_update, dict):
        update_family_consent(consent_update, uid)

    fields["updatedAt"] = int(time.time() * 1000)
    existing = get_user_profile(uid) or {}
    merged = {**existing, **fields, "id": uid, "userId": uid}
    merged["profileCompletionPercent"] = calculate_completion_percent(merged)
    if fields.get("profileCompleted") is True:
        merged["profileCompleted"] = True
        merged["profileCompletionPercent"] = 100

    updated = update_user_profile(uid, merged)

    if merged.get("profileCompleted"):
        _seed_user_baseline_from_onboarding(uid, updated)

    return {
        "success": True,
        "message": "Profile updated successfully 💗",
        "profile": updated
    }


@router.post("/onboarding")
def complete_onboarding(payload: UserProfileUpdate, uid: str = Depends(resolve_user_id)):
    """
    Validates and saves the complete multi-step health onboarding profile,
    records explicit privacy consent, and initializes personalized baselines.
    """
    fields = payload.model_dump(exclude_unset=True)

    if not fields.get("privacyConsentGiven"):
        raise HTTPException(
            status_code=400,
            detail="Explicit privacy consent is required before saving health information."
        )

    if fields.get("age") is None or fields.get("heightCm") is None or fields.get("weightKg") is None:
        raise HTTPException(
            status_code=400,
            detail="Age, height (cm), and weight (kg) are required to complete your health profile."
        )

    fields["profileCompleted"] = True
    return update_profile(UserProfileUpdate(**fields), uid=uid)
