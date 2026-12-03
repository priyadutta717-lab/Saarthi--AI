from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field, ConfigDict, field_validator

# ----------------- User & Authentication -----------------
class UserRegisterRequest(BaseModel):
    email: str
    password: str
    name: str = "Caregiver"
    role: str = "caregiver" # "caregiver" or "guardian"

class UserLoginRequest(BaseModel):
    email: str
    password: str
    role: Optional[str] = None

class UserProfileUpdate(BaseModel):
    name: Optional[str] = None
    age: Optional[int] = Field(default=None, ge=1, le=120)
    dateOfBirth: Optional[str] = None
    gender: Optional[str] = None
    biologicalSex: Optional[str] = None
    height: Optional[str] = None
    heightCm: Optional[float] = Field(default=None, ge=50, le=250)
    weight: Optional[str] = None
    weightKg: Optional[float] = Field(default=None, ge=20, le=300)
    bloodGroup: Optional[str] = None
    activityLevel: Optional[str] = None

    # Medical Information (Optional)
    conditions: Optional[str] = None
    medicalConditions: Optional[List[str]] = None
    otherMedicalCondition: Optional[str] = None
    chronicConditions: Optional[List[str]] = None
    allergies: Optional[str] = None
    currentMedications: Optional[str] = None
    medicalHistory: Optional[str] = None
    physicalLimitations: Optional[str] = None
    medicationsCount: Optional[int] = Field(default=None, ge=0, le=50)

    # Lifestyle Information
    avgSleepHours: Optional[float] = Field(default=None, ge=0, le=24)
    physicalActivityLevel: Optional[str] = None
    dailyWorkloadHours: Optional[float] = Field(default=None, ge=0, le=24)
    workHours: Optional[float] = Field(default=None, ge=0, le=24)
    stressLevel: Optional[str] = None
    waterIntakeGlasses: Optional[int] = Field(default=None, ge=0, le=30)
    dailyRoutine: Optional[str] = None
    dailyResponsibilities: Optional[str] = None
    sleepSchedule: Optional[str] = None

    # Wellness Goals
    wellnessGoals: Optional[List[str]] = None
    customWellnessGoal: Optional[str] = None

    # Family / Contact
    guardianName: Optional[str] = None
    guardianRelationship: Optional[str] = None
    guardianPhone: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    preferredLanguage: Optional[str] = None
    emergencyContact: Optional[str] = None

    # Privacy, Consent & Completion
    privacyConsentGiven: Optional[bool] = None
    familySharingConsent: Optional[Dict[str, bool]] = None
    profileCompleted: Optional[bool] = None
    onboardingStep: Optional[int] = None

class UserProfileResponse(BaseModel):
    id: str
    userId: Optional[str] = None
    name: str
    role: str
    email: str
    phone: Optional[str] = None
    age: Optional[int] = None
    dateOfBirth: Optional[str] = None
    gender: Optional[str] = None
    biologicalSex: Optional[str] = None
    height: Optional[str] = None
    heightCm: Optional[float] = None
    weight: Optional[str] = None
    weightKg: Optional[float] = None
    bloodGroup: Optional[str] = None
    activityLevel: Optional[str] = None
    conditions: Optional[str] = None
    medicalConditions: List[str] = Field(default_factory=list)
    otherMedicalCondition: Optional[str] = None
    chronicConditions: List[str] = Field(default_factory=list)
    allergies: Optional[str] = None
    currentMedications: Optional[str] = None
    medicalHistory: Optional[str] = None
    physicalLimitations: Optional[str] = None
    medicationsCount: int = 0
    avgSleepHours: Optional[float] = None
    physicalActivityLevel: Optional[str] = None
    dailyWorkloadHours: Optional[float] = None
    workHours: Optional[float] = None
    stressLevel: Optional[str] = None
    waterIntakeGlasses: Optional[int] = None
    dailyRoutine: Optional[str] = None
    wellnessGoals: List[str] = Field(default_factory=list)
    customWellnessGoal: Optional[str] = None
    guardianName: Optional[str] = None
    guardianRelationship: Optional[str] = None
    guardianPhone: Optional[str] = None
    dailyResponsibilities: Optional[str] = None
    sleepSchedule: Optional[str] = None
    preferredLanguage: str = "en"
    emergencyContact: Optional[str] = None
    privacyConsentGiven: bool = False
    profileCompleted: bool = False
    profileCompletionPercent: int = 0

# ----------------- Health Records -----------------
class SleepRecordCreate(BaseModel):
    date: str
    duration_hours: float
    bedtime: Optional[str] = "10:30 PM"
    wake_time: Optional[str] = "05:45 AM"
    quality: Optional[str] = "Good" # Poor, Fair, Good, Deep
    notes: Optional[str] = ""

class ActivityRecordCreate(BaseModel):
    date: str
    steps: int
    active_minutes: Optional[int] = 30
    exercise_duration_minutes: Optional[int] = 15
    exercise_type: Optional[str] = "Gentle Walking & Seated Stretches"

class DailyRoutineCreate(BaseModel):
    date: str
    work_hours: Optional[float] = 6.0
    chores_hours: Optional[float] = 3.5
    breaks_count: Optional[int] = 2
    mood: Optional[str] = "Good" # Good, Tired, Anxious, Peaceful
    stress_level: Optional[str] = "Low" # Low, Moderate, High
    notes: Optional[str] = ""

# ----------------- Caregiver Burnout Index -----------------
class CBIFactorBreakdown(BaseModel):
    name: str
    score: int
    weight: float
    status: str
    color: str

class TrendPoint(BaseModel):
    day: Optional[str] = None
    week: Optional[str] = None
    score: int

class CBISuggestion(BaseModel):
    id: int
    title: str
    description: str
    impact: str
    actionType: str

class CBIResponse(BaseModel):
    score: Optional[int] = 0
    maxScore: int = 100
    level: str # Low, Moderate, High, Incomplete
    riskCategory: str
    change: int = 0
    explanation: str
    factorBreakdown: List[CBIFactorBreakdown] = Field(default_factory=list)
    trend7Days: List[TrendPoint] = Field(default_factory=list)
    trend30Days: List[TrendPoint] = Field(default_factory=list)
    personalizedSuggestions: List[CBISuggestion] = Field(default_factory=list)
    profileIncomplete: bool = False
    incompleteMessage: Optional[str] = None

# ----------------- Health Debt Tracker -----------------
class HealthDebtCategoryItem(BaseModel):
    category: str
    debtPercent: int
    color: str
    note: str
    impact: str

class HealthDebtActionItem(BaseModel):
    id: int
    category: str
    text: str
    impact: str
    completed: bool

class HealthDebtResponse(BaseModel):
    currentDebtPercent: Optional[int] = 0
    previousWeekPercent: int = 0
    changePercent: int = 0
    breakdown: List[HealthDebtCategoryItem] = Field(default_factory=list)
    actionPlan: List[HealthDebtActionItem] = Field(default_factory=list)
    message: str
    profileIncomplete: bool = False
    incompleteMessage: Optional[str] = None

class HealthDebtToggleRequest(BaseModel):
    task_id: int
    completed: Optional[bool] = None

# ----------------- Anomaly Detection -----------------
class AnomalyItem(BaseModel):
    metric: str
    severity: str # info, warning, alert
    description: str
    current_value: Any
    baseline_value: Any
    suggestion: str

class AnomalyDetectionResponse(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    anomaliesDetected: bool = False
    anomalies_detected: Optional[bool] = False
    anomalyCount: int = 0
    anomaly_count: Optional[int] = 0
    anomalies: List[AnomalyItem] = Field(default_factory=list)
    unhealthyPatterns: List[Dict[str, Any]] = Field(default_factory=list)
    unhealthy_patterns: Optional[List[Dict[str, Any]]] = Field(default_factory=list)
    baselineSummary: Dict[str, Any] = Field(default_factory=dict)
    baseline_summary: Optional[Dict[str, Any]] = Field(default_factory=dict)
    analysisMethod: str = "StatisticalBaseline"
    analysis_method: Optional[str] = "StatisticalBaseline"
    profileIncomplete: bool = False
    incompleteMessage: Optional[str] = None

# ----------------- AI Voice & Assistant -----------------
class ChatHistoryItem(BaseModel):
    sender: str
    text: str
    time: Optional[str] = None

class ExerciseLink(BaseModel):
    label: str
    category: str

class ChatMessageRequest(BaseModel):
    message: str
    history: List[ChatHistoryItem] = Field(default_factory=list)
    context: Dict[str, Any] = Field(default_factory=dict)
    language: str = "auto"

class ChatMessageResponse(BaseModel):
    reply: str
    exerciseLink: Optional[ExerciseLink] = None
    activityAction: Optional[Dict[str, Any]] = None
    source: str = "gemini" # gemini, safety, fallback
    language: str = "en"
    success: bool = True

class TTSRequest(BaseModel):
    text: str
    language: str = "auto"
    speaker: Optional[str] = None

class TTSResponse(BaseModel):
    success: bool
    audio_base64: Optional[str] = None
    mime_type: Optional[str] = "audio/wav"
    format: Optional[str] = "wav"
    language_code: Optional[str] = None
    speaker: Optional[str] = None
    cleaned_text: Optional[str] = None
    phonetic_text: Optional[str] = None
    source: str = "sarvam"
    error: Optional[str] = None
    fallback_mode: Optional[str] = None
    message: Optional[str] = None

class STTRequest(BaseModel):
    audio_base64: str
    filename: Optional[str] = "recording.wav"
    language_code: Optional[str] = "unknown"

class STTResponse(BaseModel):
    success: bool
    transcript: Optional[str] = None
    language_code: Optional[str] = None
    source: str = "sarvam"
    error: Optional[str] = None

# ----------------- Reminders -----------------
class ReminderItem(BaseModel):
    id: int
    name: str
    instruction: str
    time: str
    frequency: str = "Daily"
    type: str = "Medications"
    enabled: bool = True
    color: str = "pink"
    taken: bool = False
    takenAt: Optional[str] = None

class ReminderCreate(BaseModel):
    name: str
    instruction: str
    time: str = "10:00 AM"
    frequency: str = "Daily"
    type: str = "Medications"
    color: str = "pink"

class ReminderUpdate(BaseModel):
    name: Optional[str] = None
    instruction: Optional[str] = None
    time: Optional[str] = None
    frequency: Optional[str] = None
    type: Optional[str] = None
    color: Optional[str] = None
    enabled: Optional[bool] = None
    taken: Optional[bool] = None
    takenAt: Optional[str] = None

# ----------------- Family Dashboard & Consent -----------------
class FamilySharingConsent(BaseModel):
    overallWellness: bool = True
    mood: bool = True
    sleep: bool = True
    activity: bool = True
    medicationDetails: bool = False
    aiConversations: bool = False
    privateHealthNotes: bool = False

class GuardianActivityItem(BaseModel):
    id: int
    text: str
    time: str
    type: str

class FamilySummaryResponse(BaseModel):
    caregiver: Dict[str, Any]
    consent: FamilySharingConsent
    sharedMetrics: Dict[str, Any]
    recentActivity: List[GuardianActivityItem]
    alerts: List[Dict[str, Any]]

class FamilyNudgeRequest(BaseModel):
    message: Optional[str] = None
    sender: str = "Priya"
