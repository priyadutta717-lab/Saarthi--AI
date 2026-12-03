import sys
import io
from pathlib import Path

# UTF-8 stdout
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', write_through=True)

root_dir = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(root_dir))

from backend.services.gemini_service import generate_gemini_response
from backend.services.sarvam_service import (
    clean_text_for_speech,
    detect_language_and_speaker,
    synthesize_speech
)

user_context = {
    "name": "Meena ji",
    "age": 62,
    "role": "Caregiver",
    "burnoutScore": "Moderate (43/100)",
    "healthDebt": "44%",
    "sleep": "6.5 hours",
    "steps": "3,850",
    "conditions": "Mild knee and lower back stiffness",
    "medications": [
        {"name": "Vitamin D3", "time": "08:00 AM", "instruction": "1 tablet • After breakfast", "taken": True},
        {"name": "Calcium", "time": "08:00 PM", "instruction": "1 tablet • After dinner", "taken": False},
        {"name": "Pain Relief", "time": "When needed", "instruction": "For knee/back pain", "taken": False},
        {"name": "Water Reminder", "time": "Every 2 hours", "instruction": "Drink 8 glasses daily", "taken": True}
    ]
}

print("=" * 70)
print("SAARTHI AI VOICE ASSISTANT — COMPREHENSIVE SUITE VERIFICATION")
print("=" * 70)

# TEST 1: User speaks in Hindi
print("\n[TEST 1] Hindi Sleep Complaint Query")
q1 = "मैं पिछले कुछ दिनों से ठीक से सो नहीं पा रही हूँ।"
r1 = generate_gemini_response(q1, user_context=user_context, language="hi")
reply1 = r1["reply"]
print(f"User: '{q1}'")
print(f"Reply: {reply1[:110]}...")
print(f"Language: {r1['language']}")
assert "आप पिछले कुछ दिनों से कम सो रही हैं" in reply1, "Hindi acknowledgment failed"
assert r1["language"] == "hi", "Language must be hi"
lang_code1, speaker1 = detect_language_and_speaker(reply1, "hi")
print(f"TTS Settings -> lang: {lang_code1}, speaker: {speaker1}")
assert lang_code1 == "hi-IN", "Must route to hi-IN"
print("✓ TEST 1 PASSED: Hindi query answered in Hindi & routed to hi-IN!")

# TEST 2: User speaks in English
print("\n[TEST 2] English Wellness Query")
q2 = "What should I drink in the morning?"
r2 = generate_gemini_response(q2, user_context=user_context, language="en")
reply2 = r2["reply"]
print(f"User: '{q2}'")
print(f"Reply: {reply2[:110]}...")
print(f"Language: {r2['language']}")
assert "Lukewarm Water" in reply2 or "warm water" in reply2.lower(), "Morning drink advice missing"
assert r2["language"] == "en", "Language must be en"
lang_code2, speaker2 = detect_language_and_speaker(reply2, "en")
print(f"TTS Settings -> lang: {lang_code2}, speaker: {speaker2}")
assert lang_code2 == "en-IN", "Must route to en-IN"
print("✓ TEST 2 PASSED: English query answered in English & routed to en-IN!")

# TEST 3: User speaks in Hinglish
print("\n[TEST 3] Hinglish Query with Joint Ergonomics")
q3 = "mujhe apni back pain ke baare mein puchna hai, kya mujhe heavy cheezein uthani chahiye?"
r3 = generate_gemini_response(q3, user_context=user_context, language="auto")
reply3 = r3["reply"]
print(f"User: '{q3}'")
print(f"Reply: {reply3[:110]}...")
print(f"Exercise Link: {r3.get('exerciseLink')}")
assert "भारी सामान" in reply3 or "heavy objects" in reply3.lower() or "वजन" in reply3, "Lifting advice missing"
assert r3.get("exerciseLink") is not None, "Exercise link must be attached"
lang_code3, speaker3 = detect_language_and_speaker(reply3, "auto")
print(f"TTS Settings -> lang: {lang_code3}, speaker: {speaker3}")
assert lang_code3 == "hi-IN", "Hinglish must route to hi-IN"
print("✓ TEST 3 PASSED: Hinglish query understood with exercise link & routed to hi-IN!")

# TEST 4: User asks for actual Burnout Score (CBI)
print("\n[TEST 4] Burnout Score (CBI) Retrieval")
q4 = "What is my burnout score?"
r4 = generate_gemini_response(q4, user_context=user_context, language="en")
reply4 = r4["reply"]
print(f"User: '{q4}'")
print(f"Reply: {reply4[:110]}...")
assert "43/100" in reply4 or "Moderate (43/100)" in reply4, "Actual CBI score 43/100 must be in response"
assert "burnout" in reply4.lower() or "caregiver" in reply4.lower(), "Must explain burnout context"
lang_code4, speaker4 = detect_language_and_speaker(reply4, "en")
assert lang_code4 == "en-IN", "English burnout score must speak in en-IN"
print("✓ TEST 4 PASSED: Actual database Burnout Score (43/100) retrieved and spoken in en-IN!")

# TEST 5: User asks for Medication Reminders
print("\n[TEST 5] Scheduled Medications Retrieval")
q5 = "What are my scheduled medications today?"
r5 = generate_gemini_response(q5, user_context=user_context, language="en")
reply5 = r5["reply"]
print(f"User: '{q5}'")
print(f"Reply: {reply5[:110]}...")
assert "Vitamin D3" in reply5, "Must include Vitamin D3"
assert "Calcium" in reply5, "Must include Calcium"
assert "Water" in reply5 or "Pain Relief" in reply5, "Must include Water/Pain Relief"
print("✓ TEST 5 PASSED: Actual database medication records retrieved and explained!")

# TEST 6: User speaks about fatigue / tiredness (Section 7 Exact Requirement)
print("\n[TEST 6] Hindi Fatigue Query (Section 7 Example)")
q6 = "मुझे पिछले कुछ दिनों से बहुत थकान महसूस हो रही है।"
r6 = generate_gemini_response(q6, user_context=user_context, language="hi")
reply6 = r6["reply"]
print(f"User: '{q6}'")
print(f"Reply: {reply6[:110]}...")
assert "मैं समझ सकती हूँ" in reply6, "Expected exact required phrase: 'मैं समझ सकती हूँ'"
assert "पर्याप्त आराम नहीं किया है" in reply6 or "आराम" in reply6, "Expected rest recommendation"
lang_code6, speaker6 = detect_language_and_speaker(reply6, "hi")
assert lang_code6 == "hi-IN", "Must speak in Hindi (hi-IN)"
print("✓ TEST 6 PASSED: Exact Hindi fatigue response matched and routed to hi-IN!")

# TEST 7: User asks for Health Debt Score (Section 7 Exact Requirement)
print("\n[TEST 7] Health Debt Score Query")
q7 = "What is my health debt score?"
r7 = generate_gemini_response(q7, user_context=user_context, language="en")
reply7 = r7["reply"]
print(f"User: '{q7}'")
print(f"Reply: {reply7[:110]}...")
assert "44%" in reply7, "Actual database health debt score 44% must be present"
lang_code7, speaker7 = detect_language_and_speaker(reply7, "en")
assert lang_code7 == "en-IN", "Must speak in English (en-IN)"
print("✓ TEST 7 PASSED: Actual database Health Debt score (44%) retrieved and spoken in en-IN!")

# TEST 8: Text Preprocessing for Bulbul TTS
print("\n[TEST 8] Preprocessing Text Cleaning for Bulbul Voice")
raw_text = "**Meena ji**, here is your update:\n• Drink 1 glass of water 💧\n• Take evening Calcium! 🌸\n[Learn more](http://saarthi.org)"
clean = clean_text_for_speech(raw_text)
print(f"Cleaned Text: '{clean}'")
assert "**" not in clean and "#" not in clean, "Markdown marks stripped"
assert "•" not in clean, "Bullet symbols stripped"
assert "💧" not in clean and "🌸" not in clean, "Emojis stripped"
assert "http" not in clean, "URLs stripped"
print("✓ TEST 8 PASSED: Speech text is pristine and ready for natural Indian audio synthesis!")

# TEST 9: Step Count Tracking & User Confirmation (User Test 3)
print("\n[TEST 9] Hinglish Step Count Tracking & Confirmation")
q9 = "आज मैंने 3000 steps walk किए।"
r9 = generate_gemini_response(q9, user_context=user_context, language="auto")
reply9 = r9["reply"]
action9 = r9.get("activityAction")
print(f"User: '{q9}'")
print(f"Reply: {reply9[:110]}...")
print(f"Activity Action: {action9}")
assert "3,000" in reply9 or "3000" in reply9, "Steps acknowledgment missing"
assert "50%" in reply9, "Percentage calculation (50% of 6,000) missing"
assert action9 is not None, "Activity action must be attached for user confirmation"
assert action9["steps"] == 3000, "Action steps must be 3000"
assert action9["percentage"] == 50, "Action percentage must be 50"
lang_code9, speaker9 = detect_language_and_speaker(reply9, "auto")
assert lang_code9 == "hi-IN", "Must route to hi-IN"
print("✓ TEST 9 PASSED: 3000 steps recognized, 50% target calculated, and confirmation attached!")

# TEST 10: Hindi Transliteration Fallback (Phonetic Speech)
print("\n[TEST 10] Hindi Transliteration Fallback (Phonetic Speech for Windows/Browsers)")
tts_fallback = synthesize_speech("मुझे पिछले कुछ दिनों से नींद नहीं आ रही है।", language="hi")
phonetic = tts_fallback.get("phonetic_text", "")
print(f"Phonetic Romanization: '{phonetic}'")
assert len(phonetic) > 10, "Phonetic text must be generated"
assert not any('\u0900' <= c <= '\u097F' for c in phonetic), "Phonetic text must contain Romanized phonetics for speech engines"
print("✓ TEST 10 PASSED: Hindi phonetics generated for browsers without native hi-IN voice!")

print("\n" + "=" * 70)
print("ALL 10 VERIFICATION TESTS PASSED SUCCESSFULLY! \u2705")
print("=" * 70)
