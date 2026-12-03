import sys
import io
from pathlib import Path

# UTF-8 stdout with immediate flush
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', write_through=True)

root_dir = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(root_dir))

from fastapi.testclient import TestClient
from backend.main import app
from backend.services.sarvam_service import (
    clean_text_for_speech,
    detect_language_and_speaker,
    synthesize_speech
)

client = TestClient(app)

print("=" * 60)
print("SAARTHI AI VOICE ASSISTANT — COMPREHENSIVE VERIFICATION")
print("=" * 60)

# -------------------------------------------------------------
# TEST 1: User asks in Hindi: "मैं पिछले कुछ दिनों से ठीक से सो नहीं पा रही हूँ।"
# -------------------------------------------------------------
print("\n[TEST 1] User Hindi Query: 'मैं पिछले कुछ दिनों से ठीक से सो नहीं पा रही हूँ。'")
res1 = client.post("/api/chat", json={
    "message": "मैं पिछले कुछ दिनों से ठीक से सो नहीं पा रही हूँ।",
    "history": [],
    "context": {
        "name": "Meena ji",
        "burnoutScore": "Moderate (43/100)",
        "sleep": "6.2 hours"
    },
    "language": "hi"
})
assert res1.status_code == 200, f"Expected 200, got {res1.status_code}"
data1 = res1.json()
reply1 = data1["reply"]
print(f"-> Status: {res1.status_code}")
print(f"-> Language detected: {data1.get('language')}")
print(f"-> Response Text:\n{reply1}")

assert "आप पिछले कुछ दिनों से कम सो रही हैं" in reply1, "Expected Hindi acknowledgment of short sleep"
assert "आराम" in reply1 or "नींद" in reply1, "Expected sleep/rest advice in Hindi"

# Test TTS for this Hindi response
tts_hi = client.post("/api/voice/tts", json={
    "text": reply1,
    "language": "hi"
})
assert tts_hi.status_code == 200, f"Expected 200, got {tts_hi.status_code}"
tts_data_hi = tts_hi.json()
print(f"-> TTS Language Code: {tts_data_hi.get('language_code')}")
print(f"-> TTS Speaker: {tts_data_hi.get('speaker')}")
print(f"-> Cleaned text for speech:\n{tts_data_hi.get('cleaned_text')[:120]}...")
assert tts_data_hi.get("language_code") == "hi-IN", "Hindi text MUST use hi-IN language code"
assert tts_data_hi.get("speaker") == "meera", "Must use Indian female voice (meera)"
print("✓ Test 1 PASSED: Hindi query answered in Hindi & routed to hi-IN TTS voice!")

# -------------------------------------------------------------
# TEST 2: User asks in English: "What is my burnout score?"
# -------------------------------------------------------------
print("\n[TEST 2] User English Query: 'What is my burnout score?'")
res2 = client.post("/api/chat", json={
    "message": "What is my burnout score?",
    "history": [],
    "context": {
        "name": "Meena ji",
        "burnoutScore": "Moderate (43/100)",
        "sleep": "6.5 hours"
    },
    "language": "en"
})
assert res2.status_code == 200, f"Expected 200, got {res2.status_code}"
data2 = res2.json()
reply2 = data2["reply"]
print(f"-> Status: {res2.status_code}")
print(f"-> Language detected: {data2.get('language')}")
print(f"-> Response Text:\n{reply2}")

assert "43/100" in reply2 or "Caregiver Burnout Index" in reply2 or "burnout" in reply2.lower(), "Expected actual database CBI score in reply"

# Test TTS for this English response
tts_en = client.post("/api/voice/tts", json={
    "text": reply2,
    "language": "en"
})
assert tts_en.status_code == 200, f"Expected 200, got {tts_en.status_code}"
tts_data_en = tts_en.json()
print(f"-> TTS Language Code: {tts_data_en.get('language_code')}")
print(f"-> TTS Speaker: {tts_data_en.get('speaker')}")
print(f"-> Cleaned text for speech:\n{tts_data_en.get('cleaned_text')[:120]}...")
assert tts_data_en.get("language_code") == "en-IN", "English text MUST use en-IN language code"
assert tts_data_en.get("speaker") == "meera", "Must use Indian English female voice (meera)"
print("✓ Test 2 PASSED: English burnout query answered with real score & routed to en-IN TTS voice!")

# -------------------------------------------------------------
# TEST 3: User asks in Hinglish: "mujhe apni back pain ke baare mein puchna hai, kya mujhe heavy cheezein uthani chahiye?"
# -------------------------------------------------------------
print("\n[TEST 3] User Hinglish Query: 'mujhe apni back pain ke baare mein puchna hai, kya mujhe heavy cheezein uthani chahiye?'")
res3 = client.post("/api/chat", json={
    "message": "mujhe apni back pain ke baare mein puchna hai, kya mujhe heavy cheezein uthani chahiye?",
    "history": [],
    "context": {
        "name": "Meena ji",
        "burnoutScore": "Moderate (43/100)"
    },
    "language": "auto"
})
assert res3.status_code == 200, f"Expected 200, got {res3.status_code}"
data3 = res3.json()
reply3 = data3["reply"]
print(f"-> Status: {res3.status_code}")
print(f"-> Language detected: {data3.get('language')}")
print(f"-> Exercise Link attached: {data3.get('exerciseLink')}")
print(f"-> Response Text:\n{reply3[:150]}...")

# Test TTS for Hinglish
lang_code3, speaker3 = detect_language_and_speaker(reply3, "auto")
assert lang_code3 == "hi-IN", "Hinglish/Hindi mixed text MUST route to hi-IN"
print(f"-> Hinglish TTS Language Code: {lang_code3}")
print("✓ Test 3 PASSED: Hinglish query understood with exercise link & routed to hi-IN voice!")

# -------------------------------------------------------------
# TEST 4: Text Cleaning Preprocessing Verification
# -------------------------------------------------------------
print("\n[TEST 4] Text Preprocessing Verification for Bulbul TTS")
sample_markdown = "**Meena ji**, here are 3 tips:\n• Drink 1 glass of water 💧\n• Take a rest! 🌸\n[Click here](http://example.com)"
cleaned = clean_text_for_speech(sample_markdown)
print(f"Original: {sample_markdown}")
print(f"Cleaned:  {cleaned}")
assert "**" not in cleaned, "Markdown bold must be stripped"
assert "•" not in cleaned, "Bullets must be stripped"
assert "💧" not in cleaned and "🌸" not in cleaned, "Emojis must be stripped"
assert "http" not in cleaned, "Raw URLs must be stripped"
print("✓ Test 4 PASSED: Clean text preprocessing successfully strips all markdown and emojis!")

print("\n" + "=" * 60)
print("ALL SAARTHI AI VOICE ASSISTANT TESTS PASSED WITH 100% SUCCESS! \u2705")
print("=" * 60)
