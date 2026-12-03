import os
from pathlib import Path
from dotenv import load_dotenv

# Base Directory
BASE_DIR = Path(__file__).resolve().parent

# Load .env file from project root or backend
env_path_root = BASE_DIR.parent / '.env'
env_path_backend = BASE_DIR / '.env'

if env_path_root.exists():
    load_dotenv(dotenv_path=env_path_root)
elif env_path_backend.exists():
    load_dotenv(dotenv_path=env_path_backend)
else:
    load_dotenv()

# Gemini AI Configuration
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "").strip()
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-2.5-flash").strip()

# Sarvam AI Bulbul & Saarika Configuration
SARVAM_API_KEY = os.getenv("SARVAM_API_KEY", "").strip()
SARVAM_TTS_URL = os.getenv("SARVAM_TTS_URL", "https://api.sarvam.ai/text-to-speech").strip()
SARVAM_STT_URL = os.getenv("SARVAM_STT_URL", "https://api.sarvam.ai/speech-to-text").strip()

# Firebase Configuration
FIREBASE_PROJECT_ID = os.getenv("FIREBASE_PROJECT_ID", "").strip()
FIREBASE_CREDENTIALS_PATH = os.getenv("FIREBASE_CREDENTIALS_PATH", "").strip()
FIREBASE_STORAGE_BUCKET = os.getenv("FIREBASE_STORAGE_BUCKET", "").strip()

# MongoDB Atlas Configuration
MONGODB_URI = os.getenv("MONGODB_URI", "").strip()
MONGODB_DB_NAME = os.getenv("MONGODB_DB_NAME", "saarthi").strip()

# Production Frontend URL (for CORS)
FRONTEND_URL = os.getenv("FRONTEND_URL", "").strip()

# Server Settings
PORT = int(os.getenv("PORT", "8000"))
HOST = os.getenv("HOST", "0.0.0.0")

# Local Persistent Storage Path for Firestore fallback
DATA_STORE_PATH = BASE_DIR / "data" / "store.json"

def update_api_keys(sarvam_key: str = None, gemini_key: str = None):
    """Dynamically updates API keys in memory and writes to .env file."""
    global SARVAM_API_KEY, GEMINI_API_KEY
    env_file = BASE_DIR.parent / '.env'
    lines = []
    if env_file.exists():
        lines = env_file.read_text(encoding='utf-8').splitlines()

    new_lines = []
    sarvam_written = False
    gemini_written = False

    for line in lines:
        if line.startswith('SARVAM_API_KEY=') and sarvam_key is not None:
            new_lines.append(f'SARVAM_API_KEY={sarvam_key.strip()}')
            sarvam_written = True
        elif line.startswith('GEMINI_API_KEY=') and gemini_key is not None:
            new_lines.append(f'GEMINI_API_KEY={gemini_key.strip()}')
            gemini_written = True
        else:
            new_lines.append(line)

    if sarvam_key is not None and not sarvam_written:
        new_lines.append(f'SARVAM_API_KEY={sarvam_key.strip()}')
    if gemini_key is not None and not gemini_written:
        new_lines.append(f'GEMINI_API_KEY={gemini_key.strip()}')

    env_file.write_text('\n'.join(new_lines), encoding='utf-8')

    if sarvam_key is not None:
        SARVAM_API_KEY = sarvam_key.strip()
        os.environ["SARVAM_API_KEY"] = sarvam_key.strip()
    if gemini_key is not None:
        GEMINI_API_KEY = gemini_key.strip()
        os.environ["GEMINI_API_KEY"] = gemini_key.strip()
