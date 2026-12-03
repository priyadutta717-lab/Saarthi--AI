"""
Saarthi - AI-Powered Caregiver Companion
FastAPI Application Entry Point
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.config import PORT, HOST, FRONTEND_URL
from backend.routers import (
    auth,
    health,
    analytics,
    recommendations,
    reminders,
    chat,
    family,
    voice
)

app = FastAPI(
    title="Saarthi — AI Caregiver Wellness Companion API",
    description="Preventive wellness platform designed for family caregivers with Google Gemini AI and Machine Learning analytics.",
    version="2.0.0"
)

# CORS Configuration
allowed_origins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
]
if FRONTEND_URL:
    for origin in FRONTEND_URL.split(","):
        cleaned = origin.strip().rstrip("/")
        if cleaned and cleaned not in allowed_origins:
            allowed_origins.append(cleaned)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_origin_regex=r"https://.*\.netlify\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(auth.router)
app.include_router(health.router)
app.include_router(analytics.router)
app.include_router(recommendations.router)
app.include_router(reminders.router)
app.include_router(chat.router)
app.include_router(family.router)
app.include_router(voice.router)


@app.get("/")
def root():
    return {
        "status": "online",
        "app": "Saarthi AI-Powered Caregiver Companion",
        "version": "2.0.0",
        "docs": "/docs"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "saarthi-backend",
        "version": "2.0.0"
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.main:app", host=HOST, port=PORT, reload=True)
