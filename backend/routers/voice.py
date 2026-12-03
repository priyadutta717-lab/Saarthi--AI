"""
Voice Router for Saarthi Caregiver Companion
Integrates Sarvam AI Bulbul TTS (Text-to-Speech) and Saaras STT (Speech-to-Text).
"""

import base64
from fastapi import APIRouter, HTTPException
from typing import Optional
from backend.models.schemas import TTSRequest, TTSResponse, STTRequest, STTResponse
from backend.services.sarvam_service import synthesize_speech, transcribe_audio

router = APIRouter(prefix="/api/voice", tags=["Voice Assistant (Sarvam AI)"])


class APIKeysUpdate(STTRequest.__base__):
    sarvam_api_key: Optional[str] = None
    gemini_api_key: Optional[str] = None


@router.get("/status")
def get_voice_status():
    from backend.config import SARVAM_API_KEY, GEMINI_API_KEY
    has_sarvam = bool(SARVAM_API_KEY and len(SARVAM_API_KEY.strip()) > 5)
    has_gemini = bool(GEMINI_API_KEY and len(GEMINI_API_KEY.strip()) > 5)
    return {
        "sarvam_configured": has_sarvam,
        "gemini_configured": has_gemini,
        "active_engine": "Sarvam AI (Bulbul & Saaras)" if has_sarvam else ("Google Gemini Audio STT" if has_gemini else "Browser Web Speech (hi-IN, en-IN)"),
        "sarvam_tts_ready": has_sarvam,
        "browser_tts_ready": True
    }


@router.post("/keys")
def save_keys(payload: APIKeysUpdate):
    from backend.config import update_api_keys
    update_api_keys(payload.sarvam_api_key, payload.gemini_api_key)
    return {
        "success": True,
        "message": "API keys saved successfully. Backend voice and AI services updated."
    }


@router.post("/tts", response_model=TTSResponse)
def text_to_speech(payload: TTSRequest):
    """
    Synthesizes natural Indian speech for Hindi, English, and Hinglish
    using Sarvam AI Bulbul TTS model.
    """
    result = synthesize_speech(
        text=payload.text,
        language=payload.language,
        speaker=payload.speaker
    )
    return result


@router.post("/stt", response_model=STTResponse)
def speech_to_text(payload: STTRequest):
    """
    Transcribes audio into text using Sarvam AI Saaras STT.
    Supports Hindi, English, and Hinglish voice recognition.
    """
    try:
        audio_bytes = base64.b64decode(payload.audio_base64)
        filename = payload.filename or "recording.webm"
        result = transcribe_audio(
            audio_bytes=audio_bytes,
            filename=filename,
            language_code=payload.language_code or "unknown"
        )
        return result
    except Exception as e:
        return {
            "success": False,
            "error": str(e),
            "source": "fallback"
        }
