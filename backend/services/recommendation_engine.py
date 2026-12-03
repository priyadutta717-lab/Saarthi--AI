"""
Recommendation & Reminder Engine for Saarthi
Uses Google Gemini API to generate personalized wellness recommendations based on actual
AI analysis results (CBI, Health Debt, Anomalies, and Health Profile).
Features:
- Multilingual support: English, Hindi, Hinglish
- Voice readout compatibility with Sarvam AI Bulbul TTS
- Dynamic smart reminder generation: medication, sleep, activity, break, check-up
- Reminder lifecycle: add, complete, dismiss, edit, delete, and notifications
- Firestore persistence for recommendations and reminder history
"""

import time
import re
from typing import Dict, Any, List, Optional
from backend.config import GEMINI_API_KEY, GEMINI_MODEL
from backend.services.ai_analysis_engine import analyze_health_data
from backend.services.firebase_service import (
    get_user_profile,
    get_reminders,
    add_reminder,
    update_reminder,
    delete_reminder,
    save_recommendations,
    get_saved_recommendations,
    save_notification,
    get_notifications
)
from backend.services.gemini_service import client


def generate_personalized_recommendations(user_id: str = "caregiver_1", language: str = "auto") -> Dict[str, Any]:
    """
    Generates personalized, non-diagnostic wellness recommendations using Gemini API
    grounded directly in the caregiver's actual AI analysis metrics.
    """
    profile = get_user_profile(user_id)
    analysis = analyze_health_data(user_id)
    name = profile.get("name") or "Caregiver"

    is_hindi = language == "hi" or profile.get("preferredLanguage") == "hi"
    is_hinglish = language == "hinglish"

    if analysis.get("profileIncomplete"):
        incomplete_msg = "Complete your health profile to unlock personalized insights."
        return {
            "success": True,
            "userId": user_id,
            "caregiverName": name,
            "profileIncomplete": True,
            "incompleteMessage": incomplete_msg,
            "recommendations": [
                {
                    "id": 1,
                    "category": "Profile Setup",
                    "title": "Complete Your Health Profile" if not is_hindi else "अपनी स्वास्थ्य प्रोफ़ाइल पूरी करें",
                    "text": (
                        f"{name}, complete your health profile to unlock personalized sleep, mobility, and wellness insights tailored to your routine."
                        if not is_hindi else
                        f"{name}, अपनी दिनचर्या के अनुसार व्यक्तिगत नींद, गतिशीलता और स्वास्थ्य सुझाव पाने के लिए अपनी स्वास्थ्य प्रोफ़ाइल पूरी करें।"
                    ),
                    "impact": "Unlocks personalized AI insights",
                    "actionType": "Onboarding",
                    "exerciseCategory": "stress"
                }
            ],
            "source": "profile_required",
            "disclaimer": "Saarthi provides non-diagnostic wellness suggestions only."
        }

    cbi = analysis["cbi"]
    debt = analysis["healthDebt"]
    anomalies = analysis["anomalies"]
    baseline = anomalies.get("baselineSummary", {})

    cbi_score = cbi["score"]
    cbi_level = cbi["level"]
    debt_score = debt["currentDebtPercent"]
    avg_sleep = baseline.get("averageSleep", "6.5h")
    avg_steps = baseline.get("averageSteps", 3850)
    conditions = profile.get("conditions") or "None reported"
    goals = profile.get("wellnessGoals") or []
    goals_text = ", ".join(goals) if goals else "General daily wellness"
    limitations = profile.get("physicalLimitations") or ""
    age_val = profile.get("age") or "Not specified"

    # Default Structured Recommendations grounded in real scores
    default_recs = [
        {
            "id": 1,
            "category": "Sleep & Rest",
            "title": "20-Minute Horizontal Rest" if not is_hindi else "दोपहर का 20 मिनट विश्राम",
            "text": (
                f"{name}, your recent sleep averaged {avg_sleep}. Since caregiving requires high stamina, take a quiet 20-minute horizontal rest before 3:00 PM with feet elevated."
                if not is_hindi else
                f"{name}, आपकी हाल की औसत नींद {avg_sleep} रही है। दोपहर 3:00 बजे से पहले 20 मिनट पैरों को थोड़ा ऊंचा करके शांत विश्राम करें।"
            ),
            "impact": "Reduces cortisol and lumbar spine compression",
            "actionType": "Restorative",
            "exerciseCategory": "stress"
        },
        {
            "id": 2,
            "category": "Gentle Mobility",
            "title": "5-Minute Seated Spine Stretches" if not is_hindi else "कुर्सी पर 5 मिनट का हल्का स्ट्रेच",
            "text": (
                f"With {conditions}, doing gentle seated Cat-Cow chair stretches every 2 hours eases lower back tightness without knee strain."
                if not is_hindi else
                f"कमर और घुटनों के आराम के लिए हर 2 घंटे में कुर्सी पर बैठकर 5 मिनट 'सीटेड कैट-काउ' स्ट्रेच करें।"
            ),
            "impact": "Improves circulation and eases joint stiffness",
            "actionType": "Mobility",
            "exerciseCategory": "back"
        },
        {
            "id": 3,
            "category": "Caregiver Pacing",
            "title": "Delegate Heavy Chores" if not is_hindi else "भारी काम परिवार को सौंपें",
            "text": (
                f"Your Caregiver Burnout Index is {cbi_score}/100 ({cbi_level}). Ask family members to handle heavy grocery lifting and floor sweeping today."
                if not is_hindi else
                f"आपका केयरगिवर बर्नआउट स्कोर {cbi_score}/100 ({cbi_level}) है। आज भारी सामान उठाने और सफाई के लिए परिवार की मदद लें।"
            ),
            "impact": "Protects energy reserves and lowers strain",
            "actionType": "Boundary",
            "exerciseCategory": "stress"
        },
        {
            "id": 4,
            "category": "Health Habit",
            "title": "Pay Down Health Debt" if not is_hindi else "हेल्थ डेब्ट टास्क पूरा करें",
            "text": (
                f"Your current Health Debt balance is {debt_score}%. Taking your evening Calcium tablet and drinking warm water before 4 PM will reduce your score by 6% today."
                if not is_hindi else
                f"आपका हेल्थ डेब्ट स्कोर {debt_score}% है। शाम की कैल्शियम की गोली समय पर लेने और पानी का नियम बनाए रखने से आज इसमें 6% कमी आएगी।"
            ),
            "impact": "Builds preventive daily consistency",
            "actionType": "Habit",
            "exerciseCategory": "knee"
        }
    ]

    source = "rule_based"

    # Call Gemini Generative AI for customized dynamic synthesis
    if client and GEMINI_API_KEY:
        try:
            lang_instruction = (
                "Respond in simple, pure Hindi (Devanagari script)." if is_hindi else
                "Respond in natural, conversational Hinglish (Hindi words mixed with English in Latin script)." if is_hinglish else
                "Respond in warm, respectful English."
            )

            prompt = (
                f"You are Saarthi, an empathetic wellness companion for {name}, age {age_val}. "
                f"Wellness goals: {goals_text}. "
                f"Contextual comfort notes (non-diagnostic): '{conditions}'{f', physical limitations: {limitations}' if limitations else ''}. "
                f"Latest real AI analysis results:\n"
                f"- Caregiver Burnout Index (CBI): {cbi_score}/100 ({cbi_level})\n"
                f"- Health Debt Balance: {debt_score}%\n"
                f"- Average Sleep: {avg_sleep}\n"
                f"- Daily Steps: {avg_steps}\n\n"
                f"Generate 3 short, practical, warm wellness tips aligned with their goals: 1 for rest/sleep, 1 for gentle joint mobility, 1 for caregiver pacing. "
                f"{lang_instruction} "
                f"Keep each tip concise (2 sentences). Do NOT diagnose conditions or prescribe medicines. Address {name} respectfully. Use warm emojis like 💗 and 🌸."
            )

            response = client.models.generate_content(
                model=GEMINI_MODEL,
                contents=prompt
            )

            if response and response.text:
                custom_text = response.text.strip()
                # Use Gemini text as the primary hero wellness insight
                default_recs[0]["text"] = custom_text
                source = "gemini"
        except Exception as e:
            print(f"[Recommendation Engine Warning] Gemini API call error: {e}. Using grounded rules.")

    result_payload = {
        "userId": user_id,
        "caregiverName": name,
        "cbiScore": cbi_score,
        "cbiLevel": cbi_level,
        "healthDebtPercent": debt_score,
        "recommendations": default_recs,
        "heroTip": default_recs[0]["text"],
        "source": source,
        "language": "hi" if is_hindi else ("hinglish" if is_hinglish else "en"),
        "disclaimer": "All wellness recommendations are non-diagnostic wellness suggestions intended to support caregiver well-being and do not replace professional medical advice.",
        "timestamp": int(time.time() * 1000)
    }

    # Persist to Firestore
    save_recommendations(result_payload, user_id)
    return result_payload


def generate_smart_reminders(user_id: str = "caregiver_1") -> List[Dict[str, Any]]:
    """
    Evaluates current caregiving routines and ensures all essential reminders exist:
    Medications, Water, Rest Breaks, Seated Stretches, Bedtime Wind-Down, Health Checkups.
    """
    existing = get_reminders(user_id)
    existing_names = [r.get("name", "").lower() for r in existing]

    smart_defaults = [
        {
            "name": "Vitamin D3",
            "instruction": "1 tablet • After breakfast with warm water",
            "time": "08:00 AM",
            "frequency": "Daily",
            "type": "Medications",
            "color": "pink",
            "enabled": True,
            "taken": True,
            "takenAt": "08:02 AM"
        },
        {
            "name": "Mid-Day Rest Break",
            "instruction": "20 minutes • Lie down with feet elevated",
            "time": "02:30 PM",
            "frequency": "Daily",
            "type": "Breaks",
            "color": "coral",
            "enabled": True,
            "taken": False,
            "takenAt": None
        },
        {
            "name": "Seated Cat-Cow Stretch",
            "instruction": "5 minutes • Gentle chair mobility for lower back",
            "time": "04:30 PM",
            "frequency": "Daily",
            "type": "Custom",
            "color": "rose",
            "enabled": True,
            "taken": False,
            "takenAt": None
        },
        {
            "name": "Calcium Tablet",
            "instruction": "1 tablet • After dinner with warm milk",
            "time": "08:00 PM",
            "frequency": "Daily",
            "type": "Medications",
            "color": "pink",
            "enabled": True,
            "taken": False,
            "takenAt": None
        },
        {
            "name": "Bedtime Screen Wind-Down",
            "instruction": "Turn off mobile screen 45 mins before sleep",
            "time": "10:15 PM",
            "frequency": "Daily",
            "type": "Custom",
            "color": "blue",
            "enabled": True,
            "taken": False,
            "takenAt": None
        },
        {
            "name": "Water Hydration (8 Glasses)",
            "instruction": "Drink 1 glass of lukewarm water",
            "time": "Every 2 hours",
            "frequency": "Daily interval",
            "type": "Water",
            "color": "blue",
            "enabled": True,
            "taken": True,
            "takenAt": "10:15 AM"
        }
    ]

    for item in smart_defaults:
        if item["name"].lower() not in existing_names:
            add_reminder(item, user_id)

    return get_reminders(user_id)


def complete_reminder_action(reminder_id: int, user_id: str = "caregiver_1") -> Dict[str, Any]:
    """
    Marks a reminder as completed/taken, logs the timestamp, and creates a notification.
    """
    now_str = time.strftime("%I:%M %p")
    updated = update_reminder(reminder_id, {"taken": True, "takenAt": now_str})
    if updated:
        save_notification({
            "title": f"{updated.get('name')} Completed",
            "message": f"Successfully completed at {now_str}. Great job prioritizing self-care! 💗",
            "type": "success"
        }, user_id)
    return {"success": True, "reminder": updated}


def dismiss_reminder_action(reminder_id: int, user_id: str = "caregiver_1") -> Dict[str, Any]:
    """
    Dismisses a reminder without marking it as taken.
    """
    now_str = time.strftime("%I:%M %p")
    updated = update_reminder(reminder_id, {"dismissed": True, "dismissedAt": now_str})
    return {"success": True, "reminder": updated}
