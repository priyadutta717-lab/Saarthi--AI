"""
Sarvam AI Bulbul Text-to-Speech (TTS) & Saaras Speech-to-Text (STT) Service
Provides natural, human-like Indian voice synthesis and recognition for Hindi, English, and Hinglish.

Features:
- Primary Sarvam AI Bulbul TTS API integration (model: bulbul:v3, speaker: meera, hi-IN / en-IN)
- Primary Sarvam AI Saaras STT API integration (model: saaras:v4)
- Clean text preprocessing (strips markdown, URLs, bullet symbols, emojis)
- Devanagari script detection and language code tagging
- High-resilience phonetic Hindi transliteration fallback for systems without native Hindi voice fonts
"""

import re
import requests
from typing import Dict, Any, Tuple
from backend.config import SARVAM_API_KEY, SARVAM_TTS_URL, SARVAM_STT_URL

# Recommended voice personas for Saarthi Caregiver Companion
DEFAULT_HINDI_SPEAKER = "meera"
DEFAULT_ENGLISH_SPEAKER = "meera"

# Devanagari to Roman Phonetic Mapping for speech fallback on devices without Hindi voice packs
VOWELS = {
    'अ': 'a', 'आ': 'aa', 'इ': 'i', 'ई': 'ee', 'उ': 'u', 'ऊ': 'oo', 'ऋ': 'ri',
    'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au', 'अं': 'an', 'अः': 'ah'
}

MATRAS = {
    'ा': 'aa', 'ि': 'i', 'ी': 'ee', 'ु': 'u', 'ू': 'oo', 'ृ': 'ri',
    'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au', 'ं': 'n', 'ँ': 'n', '्': '',
    'ः': 'h'
}

CONSONANTS = {
    'क': 'k', 'ख': 'kh', 'ग': 'g', 'घ': 'gh', 'ङ': 'ng',
    'च': 'ch', 'छ': 'chh', 'ज': 'j', 'झ': 'jh', 'ञ': 'ny',
    'ट': 't', 'ठ': 'th', 'ड': 'd', 'ढ': 'dh', 'ण': 'n',
    'त': 't', 'थ': 'th', 'द': 'd', 'ध': 'dh', 'न': 'n',
    'प': 'p', 'फ': 'ph', 'ब': 'b', 'भ': 'bh', 'म': 'm',
    'य': 'y', 'र': 'r', 'ल': 'l', 'व': 'v',
    'श': 'sh', 'ष': 'sh', 'स': 's', 'ह': 'h',
    'क्ष': 'ksh', 'त्र': 'tr', 'ज्ञ': 'gy',
    'ड़': 'd', 'ढ़': 'dh', 'ज़': 'z', 'फ़': 'f', 'ख़': 'kh', 'ग़': 'g'
}


def transliterate_hindi_to_phonetic(text: str) -> str:
    """
    Converts Devanagari Hindi text to phonetically pronounced Romanized words.
    Used when a browser lacks native Hindi TTS voices so it speaks the exact
    Hindi words aloud instead of dropping or skipping Devanagari characters.
    """
    if not text:
        return ""

    result = []
    i = 0
    n = len(text)

    while i < n:
        char = text[i]

        # Check two-character consonants with nukta (e.g. क़, ख़, ग़, ज़, ड़, ढ़, फ़)
        if i + 1 < n and text[i + 1] == '़':
            comb = char + text[i + 1]
            if comb in CONSONANTS:
                char = comb
                i += 1

        if char in VOWELS:
            result.append(VOWELS[char])
            i += 1
        elif char in CONSONANTS:
            cons_sound = CONSONANTS[char]
            # Check if next character is a matra or virama (halant)
            if i + 1 < n and text[i + 1] in MATRAS:
                matra = text[i + 1]
                matra_sound = MATRAS[matra]
                result.append(cons_sound + matra_sound)
                i += 2
            elif i + 1 < n and text[i + 1] == '्': # Virama (halant) - no vowel
                result.append(cons_sound)
                i += 2
            else:
                # Inherent schwa 'a' at word start/middle, soften at word end
                is_word_end = (i + 1 == n) or (text[i + 1] in ' \t\n.,!?;:()[]')
                if is_word_end and char not in ['य', 'व']:
                    result.append(cons_sound)
                else:
                    result.append(cons_sound + 'a')
                i += 1
        elif char in MATRAS:
            result.append(MATRAS[char])
            i += 1
        else:
            result.append(char)
            i += 1

    trans = "".join(result)
    # Replace Devanagari punctuation with standard Latin punctuation
    trans = trans.replace('।', '.').replace('॥', '.')
    # Clean common phonetic artifacts
    trans = re.sub(r'aa+', 'aa', trans)
    trans = re.sub(r'ee+', 'ee', trans)
    trans = re.sub(r'\s+', ' ', trans)
    return trans.strip()


def clean_text_for_speech(text: str) -> str:
    """
    Cleans markdown formatting, links, bullet points, and emojis so that
    Sarvam Bulbul TTS receives pristine conversational text.
    """
    if not text:
        return ""

    # Remove markdown links [label](url) -> label
    cleaned = re.sub(r'\[([^\]]+)\]\([^\)]+\)', r'\1', text)

    # Remove bold, italics, headers, code marks
    cleaned = re.sub(r'[*#_~`>]', '', cleaned)

    # Remove bullet symbols and dashes at beginning of lines
    cleaned = re.sub(r'^\s*[-•*]\s+', '', cleaned, flags=re.MULTILINE)

    # Remove URLs
    cleaned = re.sub(r'https?://\S+', '', cleaned)

    # Remove emojis and decorative Unicode symbols
    emoji_pattern = re.compile(
        "["
        "\U00010000-\U0010ffff"
        "\u2600-\u27BF"
        "\uFE00-\uFE0F"
        "\u200D"
        "\u2300-\u23FF"
        "\u2B50"
        "]+",
        flags=re.UNICODE
    )
    cleaned = emoji_pattern.sub('', cleaned)

    # Replace multiple newlines or colons with commas/periods for gentle speech pacing
    cleaned = re.sub(r':\s*', ', ', cleaned)
    cleaned = re.sub(r'\n+', '. ', cleaned)
    cleaned = re.sub(r'\s+([।,?.!])', r'\1', cleaned)
    cleaned = re.sub(r'([।,?.!])\1+', r'\1', cleaned)
    cleaned = re.sub(r'\s+', ' ', cleaned).strip()

    return cleaned


def detect_language_and_speaker(text: str, user_selected_language: str = "auto") -> Tuple[str, str]:
    """
    Determines BCP-47 target language code and persona speaker for Sarvam Bulbul.
    Supports Hindi (hi-IN), English (en-IN), and Hinglish (hi-IN).
    """
    cleaned = clean_text_for_speech(text)
    # Detect Devanagari script letters (excluding generic punctuation)
    has_devanagari = bool(re.search(r'[\u0904-\u0939\u0958-\u0961]', cleaned))

    # Detect common romanized Hindi / Hinglish vocabulary
    hinglish_keywords = [
        "aaj", "mujhe", "mera", "meri", "mere", "aap", "kya", "kyun", "kaise",
        "karein", "kare", "dard", "neend", "thakan", "thak", "dawai", "paani",
        "peena", "uthana", "uthani", "batao", "suno", "karo", "nahi", "bahut",
        "zyada", "kripya", "sahayata", "beti", "hai", "hain", "koshish", "aaram",
        "saarthi", "dhanyawad", "shukriya", "chahiye"
    ]
    words = re.findall(r'\b\w+\b', cleaned.lower())

    if user_selected_language == "en":
        if has_devanagari:
            return "hi-IN", DEFAULT_HINDI_SPEAKER
        return "en-IN", DEFAULT_ENGLISH_SPEAKER

    if user_selected_language == "hi":
        return "hi-IN", DEFAULT_HINDI_SPEAKER

    # For auto / hinglish mode:
    if has_devanagari:
        return "hi-IN", DEFAULT_HINDI_SPEAKER

    hinglish_match_count = sum(1 for w in words if w in hinglish_keywords)
    if user_selected_language == "hinglish" or hinglish_match_count >= 2:
        return "hi-IN", DEFAULT_HINDI_SPEAKER

    return "en-IN", DEFAULT_ENGLISH_SPEAKER


def synthesize_speech(
    text: str,
    language: str = "auto",
    speaker: str = None
) -> Dict[str, Any]:
    """
    Generates natural Indian speech using Sarvam AI Bulbul TTS API.
    Returns base64 WAV audio and metadata. If API key is not configured or fails,
    provides phonetically aligned text so browser speech engines speak the exact
    Hindi words aloud without skipping Devanagari characters.
    """
    cleaned_text = clean_text_for_speech(text)
    if not cleaned_text:
        return {
            "success": False,
            "error": "Empty text provided for speech synthesis",
            "source": "fallback"
        }

    target_lang, detected_speaker = detect_language_and_speaker(cleaned_text, language)
    final_speaker = speaker or detected_speaker

    # Prepare phonetic Hindi transliteration for browser fallback
    has_devanagari = bool(re.search(r'[\u0904-\u0939\u0958-\u0961]', cleaned_text))
    phonetic_text = transliterate_hindi_to_phonetic(cleaned_text) if has_devanagari else cleaned_text

    # 1. Primary: Sarvam AI Bulbul TTS API
    if SARVAM_API_KEY:
        try:
            headers = {
                "api-subscription-key": SARVAM_API_KEY,
                "Content-Type": "application/json"
            }

            safe_text = cleaned_text[:2000]

            payload = {
                "inputs": [safe_text],
                "target_language_code": target_lang,
                "speaker": final_speaker,
                "model": "bulbul:v3",
                "pace": 0.95,
                "speech_sample_rate": 22050,
                "enable_preprocessing": True
            }

            response = requests.post(
                SARVAM_TTS_URL,
                json=payload,
                headers=headers,
                timeout=12
            )

            if response.status_code == 200:
                data = response.json()
                audios = data.get("audios", [])
                if audios and len(audios) > 0 and audios[0]:
                    return {
                        "success": True,
                        "audio_base64": audios[0],
                        "mime_type": "audio/wav",
                        "format": "wav",
                        "language_code": target_lang,
                        "speaker": final_speaker,
                        "cleaned_text": safe_text,
                        "phonetic_text": phonetic_text,
                        "source": "sarvam"
                    }
                else:
                    print("[Sarvam TTS Warning] Response 200 but audio list is empty")
            else:
                print(f"[Sarvam TTS Warning] HTTP {response.status_code}: {response.text[:200]}")
        except Exception as e:
            print(f"[Sarvam TTS Error] Failed calling Sarvam API: {e}")

    # 2. Resilient Fallback with Phonetic Hindi Transliteration
    return {
        "success": False,
        "source": "fallback",
        "fallback_mode": "browser_tts",
        "cleaned_text": cleaned_text,
        "phonetic_text": phonetic_text,
        "language_code": target_lang,
        "speaker": final_speaker,
        "has_devanagari": has_devanagari,
        "message": "Sarvam API key not configured or call failed; using resilient browser speech with phonetic Hindi pronunciation."
    }


def transcribe_audio(
    audio_bytes: bytes,
    filename: str = "recording.webm",
    language_code: str = "unknown"
) -> Dict[str, Any]:
    """
    Transcribes spoken audio into text using Sarvam AI Saaras/Saarika STT API.
    Supports multilingual detection (Hindi, English, Hinglish).
    Falls back to Gemini audio transcription if Sarvam key is not configured.
    """
    mime = "audio/webm" if (filename and filename.endswith(".webm")) else "audio/wav"

    # 1. Primary: Sarvam AI Saaras STT API
    if SARVAM_API_KEY:
        try:
            headers = {
                "api-subscription-key": SARVAM_API_KEY
            }
            files = {
                "file": (filename, audio_bytes, mime)
            }
            data = {
                "model": "saaras:v4",
                "mode": "transcribe",
                "language_code": language_code or "unknown"
            }

            response = requests.post(
                SARVAM_STT_URL,
                files=files,
                data=data,
                headers=headers,
                timeout=15
            )

            if response.status_code == 200:
                result = response.json()
                return {
                    "success": True,
                    "transcript": result.get("transcript", ""),
                    "language_code": result.get("language_code", "hi-IN"),
                    "source": "sarvam"
                }
            else:
                print(f"[Sarvam STT Warning] HTTP {response.status_code}: {response.text[:200]}")
                return {
                    "success": False,
                    "error": f"Sarvam STT returned {response.status_code}",
                    "source": "fallback"
                }
        except Exception as e:
            print(f"[Sarvam STT Error] Failed calling Sarvam STT: {e}")

    # 2. Fallback: Gemini multimodal audio transcription if Gemini API key is available
    from backend.config import GEMINI_API_KEY
    if GEMINI_API_KEY:
        try:
            from google import genai
            from google.genai import types
            client = genai.Client(api_key=GEMINI_API_KEY)
            prompt = (
                "You are an expert multilingual speech-to-text transcriber for Hindi, Indian English, and Hinglish. "
                "Transcribe the user's spoken voice from this audio clip verbatim. "
                "Return ONLY the exact spoken transcript without quotation marks, explanations, or labels."
            )
            audio_part = types.Part.from_bytes(data=audio_bytes, mime_type=mime)
            res = client.models.generate_content(
                model="gemini-2.5-flash",
                contents=[audio_part, prompt]
            )
            if res and res.text and res.text.strip():
                return {
                    "success": True,
                    "transcript": res.text.strip(),
                    "language_code": language_code or "hi-IN",
                    "source": "gemini"
                }
        except Exception as gem_err:
            print(f"[Gemini STT Warning] Gemini audio transcription error: {gem_err}")

    return {
        "success": False,
        "error": "Neither SARVAM_API_KEY nor GEMINI_API_KEY is configured",
        "source": "fallback"
    }
