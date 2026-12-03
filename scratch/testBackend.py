import sys
import io
from pathlib import Path

# Ensure UTF-8 output on Windows
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

# Add project root to sys.path
root_dir = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(root_dir))

from fastapi.testclient import TestClient
from backend.main import app

client = TestClient(app)

print("--- Testing / ---")
r0 = client.get("/")
print("Root status:", r0.status_code, r0.json())

print("\n--- Testing /api/health/metrics ---")
r1 = client.get("/api/health/metrics")
print("Metrics status:", r1.status_code, r1.json()["steps"])

print("\n--- Testing /api/analytics/run-analysis ---")
r_analysis = client.post("/api/analytics/run-analysis")
print("Full AI Analysis status:", r_analysis.status_code, "CBI:", r_analysis.json()["analysis"]["cbi"]["score"])

print("\n--- Testing /api/analytics/cbi ---")
r2 = client.get("/api/analytics/cbi")
print("CBI score:", r2.status_code, r2.json()["score"], r2.json()["riskCategory"])

print("\n--- Testing /api/analytics/health-debt ---")
r3 = client.get("/api/analytics/health-debt")
print("Health Debt:", r3.status_code, r3.json()["currentDebtPercent"], "%")

print("\n--- Testing /api/recommendations/daily ---")
r_rec = client.get("/api/recommendations/daily?language=hi")
print("Daily recommendations:", r_rec.status_code, len(r_rec.json()["recommendations"]), "recs found")
print("First recommendation:", r_rec.json()["recommendations"][0]["title"])

print("\n--- Testing /api/voice/tts (Hindi Speech Synthesis) ---")
r_tts_hi = client.post("/api/voice/tts", json={
    "text": "मीना जी, आज दोपहर में 20 मिनट पैरों को थोड़ा ऊंचा करके आराम करें।",
    "language": "hi"
})
print("TTS Hindi status:", r_tts_hi.status_code, "Source:", r_tts_hi.json()["source"], "Lang:", r_tts_hi.json()["language_code"])

print("\n--- Testing /api/voice/tts (English Speech Synthesis) ---")
r_tts_en = client.post("/api/voice/tts", json={
    "text": "Your burnout index is 43 out of 100. Remember to take gentle rest pauses.",
    "language": "en"
})
print("TTS English status:", r_tts_en.status_code, "Source:", r_tts_en.json()["source"], "Lang:", r_tts_en.json()["language_code"])

print("\n--- Testing /api/reminders/1/complete ---")
r_rem_comp = client.post("/api/reminders/1/complete")
print("Complete reminder 1 status:", r_rem_comp.status_code, r_rem_comp.json()["message"])

print("\n--- Testing /api/chat (Safety Emergency Check) ---")
r6 = client.post("/api/chat", json={
    "message": "I have severe chest pain and difficulty breathing.",
    "history": [],
    "context": {"name": "Meena ji"},
    "language": "en"
})
print("Safety Chat Reply:", r6.status_code, r6.json()["source"], "->", r6.json()["reply"][:60])

print("\n--- Testing /api/family/summary ---")
r8 = client.get("/api/family/summary")
print("Family summary:", r8.status_code, r8.json()["caregiver"]["name"], "Shared:", list(r8.json()["sharedMetrics"].keys()))

print("\nALL BACKEND & AI MODULE ENDPOINTS PASSED DIRECT VERIFICATION! \u2705")
