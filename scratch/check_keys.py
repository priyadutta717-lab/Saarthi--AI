import re
from pathlib import Path

transcript_path = Path(r"C:\Users\Dell\.gemini\antigravity\brain\89078aa2-fa63-429c-8981-ea79377de9d5\.system_generated\logs\transcript.jsonl")
if transcript_path.exists():
    content = transcript_path.read_text(encoding="utf-8", errors="ignore")
    sarvam_keys = re.findall(r"sarvam[_\w]*\s*[:=]\s*[\"']?([a-zA-Z0-9_-]{15,})", content, re.IGNORECASE)
    gemini_keys = re.findall(r"AIza[a-zA-Z0-9_-]{30,}", content)
    print("Found Sarvam keys:", sarvam_keys[:5])
    print("Found Gemini keys:", gemini_keys[:5])
else:
    print("Transcript not found")
