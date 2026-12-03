# Saarthi--AI – AI-Powered Caregiver Companion
> **“Your health. Your balance. Your Saarthi.”**

A modern, preventive healthcare and wellness companion designed specifically for caregivers to monitor their physical, emotional, and preventive wellness while caring for family members.

Developed as a project for **Applied AI & Prototype Development** at **Chitkara University, Himachal Pradesh**.

---

## 🌟 Full-Stack & AI/ML Architecture

```
                 SAARTHI CLIENT
                       │
                       ▼
             React.js Frontend (Vite)
                       │
                       ▼
                  aiService.js / apiClient.js
                       │
                       ▼
              FastAPI Backend (/api)
                       │
        ┌──────────────┴──────────────┐
        │                             │
   Safety Layer                  Google Gemini AI
  (Deterministic)             (Official google-genai)
        │                             │
        └──────────────┬──────────────┘
                       │
                       ▼
           AI / ML Behavioral Engines
       ┌───────────────┼───────────────┐
       ▼               ▼               ▼
   Caregiver       Health Debt     Isolation Forest
 Burnout Index      Tracker        Anomaly Detection
   (0-100 CBI)       (0-100)       (Scikit-Learn ML)
                       │
                       ▼
         Firebase Firestore / Storage
```

---

## 🤖 AI Integration & Google Gemini LLM

Saarthi integrates a real Google Gemini generative AI model for dynamic, empathetic, and personalized conversational responses.

### Conversational Architecture
1. **User Message** enters via typed text or Hands-Free Web Speech Recognition.
2. **Safety & Emergency Layer**: Deterministically screens for acute symptoms (severe chest pain, breathing difficulty, stroke signs, self-harm).
   - If an emergency is detected $\rightarrow$ returns immediate emergency guidance with `source: 'safety'`.
3. **Google Gemini Generative AI**:
   - Uses the official Google GenAI SDK (`google.genai`) with configurable Flash-class models (default: `gemini-2.5-flash`).
   - Receives contextually safe caregiver profile data (sleep hours, step mobility, CBI score, health debt, conditions, preferred language).
   - Responds naturally in **English**, **Hindi (Devanagari)**, or **Hinglish**.
   - Strict non-diagnostic safety boundary (recommends medical evaluation, never changes clinical prescriptions).
4. **Deterministic Fallback Layer (`conversationEngine.js`)**:
   - If the Gemini API key is not configured, internet is unavailable, or quota is reached, Saarthi seamlessly generates structured, empathetic wellness guidance with `source: 'fallback'`.
   - The application **never crashes or freezes**.

---

## 🧠 Machine Learning & Behavioral Analytics

1. **Caregiver Burnout Index (CBI) (`/burnout`)**:
   - Algorithmic weighted 0–100 index:
     - Sleep Deprivation: 30%
     - Physical Inactivity: 20%
     - Caregiving Workload: 20%
     - Stress Level: 20%
     - Routine Irregularity: 10%
   - Categorized as Low (0–30), Moderate (31–60), and Elevated (61–100).
   - Historical 7-day and 30-day trajectory charts.

2. **Health Debt Tracker (`/health-debt`)**:
   - Quantifies neglected preventive self-care habits (missed medication, sleep deficit, lack of breaks, overdue checkups).
   - Interactive real-time task checklist: checking off habits dynamically pays down health debt live!

3. **Isolation Forest Lifestyle Anomaly Detection**:
   - Python Scikit-learn multivariate `IsolationForest` detecting anomalous co-variations in sleep duration and daily steps against a personal baseline.
   - Generates actionable, non-clinical lifestyle alerts.

4. **Consent-Based Family Dashboard (`/guardian`)**:
   - Caregivers control granular sharing permissions (Wellness, Sleep, Steps, Mood, Medications).
   - Strict privacy: AI assistant conversations and private clinical notes remain 100% confidential.
   - Family members can send warm love notes and hydration nudges.

---

## 🛠 Tech Stack

### Frontend:
- **React 18** (Vite 5 build tooling)
- **Tailwind CSS 3** (Custom soft pink/lavender wellness aesthetic)
- **Recharts** (Interactive Area, Bar, and Line charts)
- **Lucide React** (Accessible modern icon set)
- **Web Speech API** (`SpeechRecognition` & `SpeechSynthesis`)

### Backend:
- **Python 3.11**
- **FastAPI** (High-performance REST API with Pydantic validation)
- **Google GenAI SDK** (`google-genai` for Gemini Flash models)
- **Pandas, NumPy & Scikit-learn** (Isolation Forest anomaly detection & CBI scoring)
- **Firebase Admin SDK** (Firestore & Firebase Auth integration)
- **Persistent Local Document Store** (Full offline CRUD resilience)

---

## 🚀 Setup & Running Instructions

### 1. Environment Setup

Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Configure your environment variables in `.env`:
```env
# Google Gemini API Key from https://aistudio.google.com/
GEMINI_API_KEY=your_actual_gemini_api_key_here

# Model Selection (Default: gemini-2.5-flash)
GEMINI_MODEL=gemini-2.5-flash

# Firebase Settings (Optional for Cloud Firestore sync)
FIREBASE_PROJECT_ID=
FIREBASE_CREDENTIALS_PATH=
```

### 2. Install Dependencies

**Frontend:**
```bash
npm install
```

**Python Backend:**
```bash
pip install -r backend/requirements.txt
```

### 3. Run the Application

**Option A — In Two Separate Terminals:**

Terminal 1 (FastAPI Backend on port 8000):
```bash
npm run server
# or: uvicorn backend.main:app --port 8000 --reload
```

Terminal 2 (React Frontend on port 5173):
```bash
npm run dev
```

**Option B — Open in Browser:**
- Frontend: [http://localhost:5173](http://localhost:5173)
- FastAPI Swagger Documentation: [http://localhost:8000/docs](http://localhost:8000/docs)

---

## 🔒 Security & Privacy

- **Zero Client-Side Secret Leakage:** The Gemini API key and Firebase credentials reside strictly on the server and are never exposed to browser JavaScript, HTML, or Vite bundles.
- **Role-Based Routing:** Strict route guards separating Caregiver (`/dashboard`, `/profile`, `/reminders`, `/insights`, `/exercises`, `/assistant`) and Guardian (`/guardian`).
- **Consent-Controlled Visibility:** Family members only receive metrics explicitly toggled on by the caregiver.

---

## 🧪 Automated Testing & Verification Suite

Saarthi includes a comprehensive end-to-end Python test suite covering feature engineering, mathematical modeling, ML anomaly detection, and REST API endpoints:

```bash
# Run the complete test suite
python -m unittest backend.tests.test_analytics_pipeline -v
```

### Test Coverage Summary:
- **`test_01_pandas_feature_engineering_and_defaults`**: Validates DataFrame ingestion, missing data imputation, and baseline statistical moments.
- **`test_02_cbi_formula_and_factor_weights`**: Verifies weighted composite scoring under boundary conditions (0-100) and risk level classification.
- **`test_03_health_debt_calculation_and_dynamic_reduction`**: Verifies dynamic reduction of health debt balance upon user micro-task toggles.
- **`test_04_isolation_forest_anomaly_detection`**: Tests Scikit-learn `IsolationForest` on multivariate `[sleep, steps]` vectors, isolating synthetic outliers with precision.
- **`test_05_recommendation_grounding_and_safety`**: Confirms recommendations are strictly grounded in user metrics and carry mandatory non-diagnostic disclaimers.
- **`test_06_fastapi_analytics_endpoints`**: Tests live HTTP responses for `/api/analytics/run-analysis`, `/api/analytics/cbi`, `/api/analytics/health-debt`, `/api/analytics/anomalies`, and `/api/recommendations/daily`.

---

## 🎓 Academic Viva & Technical Defense (3rd-Year CSE Project Viva)

This section provides comprehensive answers to critical technical questions commonly asked during university capstone reviews, external examiner vivas, and technical interviews.

### Q1: Why did you choose Isolation Forest over K-Means or simple thresholding for anomaly detection?
> **Answer:**
> - **Failure of Static Thresholds:** Static thresholds (e.g., `sleep < 6h`) fail because what constitutes anomalous behavior depends on the caregiver's personal baseline. A caregiver who consistently sleeps 6.5 hours has a different lifestyle distribution than one who usually sleeps 8.0 hours.
> - **Why Isolation Forest:** Unlike density-based clustering (e.g., DBSCAN) or distance-based methods (K-Means) which assume convex clusters and high computational complexity $\mathcal{O}(n^2)$ or distance calculations, **Isolation Forest** explicitly isolates anomalies instead of profiling normal points. Because anomalies are "few and different", they are isolated closer to the root of randomized decision trees (shorter average path length $h(x)$).
> - **Multivariate Correlation:** Isolation Forest effectively captures subtle multidimensional co-variations (e.g., moderate sleep drop occurring simultaneously with a severe spike in caregiving hours and drop in mobility), which univariate thresholds miss completely.
> - **Complexity:** In training, its time complexity is $\mathcal{O}(t \cdot \psi \log \psi)$ where $\psi$ is the sub-sampling size and $t$ is the number of trees, making it extremely lightweight for real-time edge or server execution.

---

### Q2: What is the mathematical formulation of the Caregiver Burnout Index (CBI)?
> **Answer:**
> The Caregiver Burnout Index is a normalized composite score $CBI \in [0, 100]$ computed using a linear weighted aggregation of 5 lifestyle strain factors:
>
> $$CBI = \text{round}\left( \sum_{i=1}^{5} w_i \cdot F_i \right)$$
>
> Where:
> 1. **Sleep Deprivation Factor ($F_1$, weight $w_1 = 0.30$):**
>    $$F_1 = \text{clip}\left(\frac{7.5 - \bar{S}}{2.5} \times 100, 0, 100\right)$$
>    where $\bar{S}$ is the 7-day average sleep hours (benchmark: 7.5h restorative rest).
> 2. **Physical Inactivity Factor ($F_2$, weight $w_2 = 0.20$):**
>    $$F_2 = \text{clip}\left(\frac{6000 - \bar{M}}{4000} \times 100, 0, 100\right)$$
>    where $\bar{M}$ is average daily steps (benchmark: 6,000 steps).
> 3. **Caregiving Strain Factor ($F_3$, weight $w_3 = 0.20$):**
>    $$F_3 = \text{clip}\left(\frac{H_{\text{total}} - 4.0}{7.0} \times 100, 0, 100\right)$$
>    where $H_{\text{total}} = H_{\text{work}} + H_{\text{chores}}$ is total daily strain hours.
> 4. **Reported Stress Factor ($F_4$, weight $w_4 = 0.20$):**
>    Categorical mapping: $\text{Low} \to 25$, $\text{Moderate} \to 55$, $\text{High} \to 85$.
> 5. **Routine Irregularity Factor ($F_5$, weight $w_5 = 0.10$):**
>    $$F_5 = \text{clip}(\sigma_{\text{sleep}} \times 45.0, 15, 100)$$
>    capturing the variance and sleep schedule unpredictability.
>
> **Clinical Risk Tiers:**
> - $0 \le CBI \le 30$: Low Burnout Indicators (Balanced Routine).
> - $31 \le CBI \le 60$: Moderate Strain (Micro-Rest Recovery Needed).
> - $61 \le CBI \le 100$: Elevated Risk (Urgent Chore Delegation & Prolonged Rest).

---

### Q3: How does the Health Debt Tracker calculate dynamic balance adjustments?
> **Answer:**
> Health Debt quantifies the cumulative deficit of neglected preventive behaviors. It is calculated dynamically:
>
> $$\text{HealthDebt} = \text{clip}\left( B + \sum_{k=1}^{N_{\text{tasks}}} \Delta_{\text{task}, k} \cdot (1 - c_k) + \sum_{j=1}^{M_{\text{meds}}} \Delta_{\text{med}, j} \cdot (1 - m_j), 8, 85 \right)$$
>
> - $B = 14\%$ (Base biological maintenance buffer).
> - $c_k \in \{0, 1\}$ indicates whether task $k$ is completed.
> - $m_j \in \{0, 1\}$ indicates whether scheduled dose $j$ was taken.
> - When a caregiver toggles a checkbox in the UI, an asynchronous HTTP `POST /api/analytics/health-debt/toggle` recalculates the debt in real time, updating the state in `AppContext` and triggering a reactive animation on the gauge.

---

### Q4: How is the multilingual voice pipeline structured for natural Indian speech?
> **Answer:**
> The assistant implements a complete dual-engine architecture:
> 1. **Speech-to-Text (STT):**
>    - Primary: **Sarvam AI Saaras STT API** (`saaras:v2`) optimized for Indian accents, code-mixed Hindi-English (Hinglish), and regional dialect nuances.
>    - Browser Native: HTML5 `webkitSpeechRecognition` with dynamic language tagging (`hi-IN`, `en-IN`).
>    - Silence Detection & Continuous Mode: Automatically detects 1.4-second silence to trigger auto-submit without requiring the user to press stop, emulating Google Voice Search.
> 2. **Intelligence:**
>    - **Google Gemini 2.5 Flash**: Ingests user transcripts and injects contextual profile data (sleep, steps, CBI). Outputs compassionate, concise responses in the exact language the user spoke.
> 3. **Text-to-Speech (TTS):**
>    - Primary: **Sarvam AI Bulbul TTS API** (`bulbul:v2`) using natural Indian voices (e.g., `meera`, `arvind`) with high-fidelity pronunciation of Devanagari Hindi text and colloquial Hinglish.
>    - Fallback: HTML5 `SpeechSynthesisUtterance` with heuristic Indian voice matching (`hi-IN`, `en-IN`).
>    - Interruption Handling: Users can speak or tap the microphone at any time to immediately abort active audio playback.

---

### Q5: How do you guarantee safety, privacy, and clinical boundary compliance?
> **Answer:**
> - **Deterministic Pre-LLM Safety Filter:** Regex and keyword checks intercept acute cardiovascular, respiratory, stroke, and self-harm keywords prior to calling the LLM, immediately returning emergency helpline numbers (`112`, `108`).
> - **System Prompt Grounding:** Gemini is strictly instructed via system instructions: "You are a wellness companion, not a medical doctor. Never prescribe medications or diagnose diseases. Always refer to healthcare professionals for clinical symptoms."
> - **Mandatory Non-Diagnostic Disclaimers:** All UI views (`BurnoutPage`, `HealthDebtPage`, `HealthInsightsPage`, `InsightsPage`) embed a standardized `<DisclaimerBanner />` and every JSON response includes an explicit disclaimer.
> - **Granular Consent Matrix:** In `/guardian`, caregivers can independently permit or restrict access to their sleep, activity, or mood, while AI chat logs and personal health notes remain strictly private.

---

## 👥 Project Team (Chitkara University)

- **Priya Dutta** (2411981434)
- **Nandini** (2411981366)
- **Parianshi** (2411981400)
- **Shaina** (2411981518)
- **Guide:** Mr. Rinku Saini
- **Subject:** Applied AI and Prototype Development
- **Department:** School of Engineering and Technology, Chitkara University, Himachal Pradesh
