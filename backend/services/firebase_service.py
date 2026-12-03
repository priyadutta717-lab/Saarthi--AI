import os
import json
import time
from pathlib import Path
from typing import Dict, Any, List, Optional
from backend.config import (
    FIREBASE_PROJECT_ID,
    FIREBASE_CREDENTIALS_PATH,
    MONGODB_URI,
    MONGODB_DB_NAME,
    DATA_STORE_PATH,
    BASE_DIR
)

# Try initializing MongoDB Atlas (Primary Production Database when MONGODB_URI is set)
mongo_initialized = False
mongo_db = None
if MONGODB_URI:
    try:
        from pymongo import MongoClient
        mongo_client = MongoClient(MONGODB_URI, serverSelectionTimeoutMS=5000)
        mongo_client.admin.command("ping")
        mongo_db = mongo_client[MONGODB_DB_NAME]
        mongo_initialized = True
        print(f"[MongoDB] Connected to MongoDB Atlas database: {MONGODB_DB_NAME}")
    except Exception as e:
        print(f"[MongoDB] Connection warning ({e}). Falling back to local persistent store.")
        mongo_initialized = False
        mongo_db = None

# Try initializing Firebase Admin
firebase_initialized = False
db_client = None

try:
    import firebase_admin
    from firebase_admin import credentials, firestore

    cred = None
    cred_path = FIREBASE_CREDENTIALS_PATH
    if not cred_path:
        local_key = BASE_DIR / "serviceAccountKey.json"
        if local_key.exists():
            cred_path = str(local_key)

    if cred_path and os.path.exists(cred_path):
        cred = credentials.Certificate(cred_path)
        firebase_admin.initialize_app(cred)
        db_client = firestore.client()
        firebase_initialized = True
        print(f"[Firebase] Successfully connected to Firestore using {cred_path}")
    elif FIREBASE_PROJECT_ID:
        firebase_admin.initialize_app(options={"projectId": FIREBASE_PROJECT_ID})
        db_client = firestore.client()
        firebase_initialized = True
        print(f"[Firebase] Initialized with Project ID: {FIREBASE_PROJECT_ID}")
    else:
        print("[Firebase] No credentials found. Running with local persistent document store.")
except Exception as e:
    print(f"[Firebase] Note: Firestore initialization skipped ({e}). Running with local persistent store.")
    firebase_initialized = False
    db_client = None


# Default Seed Data
INITIAL_DATA = {
    "users": {
        "caregiver_1": {
            "id": "caregiver_1",
            "email": "meena.ji@saarthi.care",
            "name": "Meena ji",
            "role": "caregiver",
            "password_hash": "caregiver123"
        },
        "guardian_1": {
            "id": "guardian_1",
            "email": "guardian@saarthi.demo",
            "name": "Priya",
            "role": "guardian",
            "password_hash": "demo123"
        }
    },
    "healthProfiles": {
        "caregiver_1": {
            "id": "caregiver_1",
            "userId": "caregiver_1",
            "name": "Meena ji",
            "role": "Caregiver",
            "age": 62,
            "gender": "Female",
            "height": '5\'2" (157 cm)',
            "weight": "58 kg",
            "bloodGroup": "B+",
            "conditions": "Mild knee and lower back stiffness, past irregular sleep",
            "medicationsCount": 3,
            "guardianName": "Priya",
            "guardianRelationship": "Daughter (Guardian)",
            "guardianPhone": "+91 98765 43210",
            "email": "meena.ji@saarthi.care",
            "phone": "+91 98234 56789",
            "workHours": 6.0,
            "dailyWorkloadHours": 6.0,
            "heightCm": 157,
            "weightKg": 58,
            "avgSleepHours": 6.5,
            "physicalActivityLevel": "Moderate",
            "stressLevel": "Low",
            "wellnessGoals": ["Improve sleep", "Maintain a healthy routine"],
            "medicalConditions": ["Knee or joint pain"],
            "privacyConsentGiven": True,
            "profileCompleted": True,
            "profileCompletionPercent": 100,
            "dailyResponsibilities": "Household chores, elderly care, cooking",
            "sleepSchedule": "10:30 PM - 5:45 AM",
            "preferredLanguage": "en",
            "emergencyContact": "+91 98765 43210"
        }
    },
    "sleepRecords": [
        {"id": "sl_1", "userId": "caregiver_1", "date": "Mon", "duration_hours": 6.2, "quality": "Fair"},
        {"id": "sl_2", "userId": "caregiver_1", "date": "Tue", "duration_hours": 6.5, "quality": "Good"},
        {"id": "sl_3", "userId": "caregiver_1", "date": "Wed", "duration_hours": 5.8, "quality": "Poor"},
        {"id": "sl_4", "userId": "caregiver_1", "date": "Thu", "duration_hours": 7.0, "quality": "Good"},
        {"id": "sl_5", "userId": "caregiver_1", "date": "Fri", "duration_hours": 6.8, "quality": "Good"},
        {"id": "sl_6", "userId": "caregiver_1", "date": "Sat", "duration_hours": 7.5, "quality": "Deep"},
        {"id": "sl_7", "userId": "caregiver_1", "date": "Sun", "duration_hours": 6.75, "quality": "Good"}
    ],
    "activityRecords": [
        {"id": "act_1", "userId": "caregiver_1", "date": "Mon", "steps": 3200, "active_minutes": 25},
        {"id": "act_2", "userId": "caregiver_1", "date": "Tue", "steps": 4100, "active_minutes": 35},
        {"id": "act_3", "userId": "caregiver_1", "date": "Wed", "steps": 3600, "active_minutes": 28},
        {"id": "act_4", "userId": "caregiver_1", "date": "Thu", "steps": 4900, "active_minutes": 42},
        {"id": "act_5", "userId": "caregiver_1", "date": "Fri", "steps": 3400, "active_minutes": 30},
        {"id": "act_6", "userId": "caregiver_1", "date": "Sat", "steps": 5200, "active_minutes": 50},
        {"id": "act_7", "userId": "caregiver_1", "date": "Sun", "steps": 3850, "active_minutes": 32}
    ],
    "medications": [
        {
            "id": 1,
            "userId": "caregiver_1",
            "name": "Vitamin D3",
            "instruction": "1 tablet • After breakfast",
            "time": "08:00 AM",
            "frequency": "Daily",
            "type": "Medications",
            "enabled": True,
            "color": "pink",
            "taken": True,
            "takenAt": "08:02 AM"
        },
        {
            "id": 2,
            "userId": "caregiver_1",
            "name": "Calcium",
            "instruction": "1 tablet • After dinner",
            "time": "08:00 PM",
            "frequency": "Daily",
            "type": "Medications",
            "enabled": True,
            "color": "coral",
            "taken": False,
            "takenAt": None
        },
        {
            "id": 3,
            "userId": "caregiver_1",
            "name": "Pain Relief (if needed)",
            "instruction": "1 tablet • For knee/back pain",
            "time": "Only when needed",
            "frequency": "As needed",
            "type": "Medications",
            "enabled": True,
            "color": "rose",
            "taken": False,
            "takenAt": None
        },
        {
            "id": 4,
            "userId": "caregiver_1",
            "name": "Water Reminder",
            "instruction": "Drink 8 glasses of water",
            "time": "Every 2 hours",
            "frequency": "Daily interval",
            "type": "Water",
            "enabled": True,
            "color": "blue",
            "taken": True,
            "takenAt": "10:15 AM"
        }
    ],
    "dailyRecords": [
        {
            "id": "dr_1",
            "userId": "caregiver_1",
            "date": "Today",
            "stress_level": "Low",
            "stress_note": "Keep it up! 💗",
            "mood": "Good",
            "mood_note": "You're doing great!",
            "chores_hours": 3.5,
            "work_hours": 6.0
        }
    ],
    "healthDebtTasks": [
        {"id": 1, "userId": "caregiver_1", "category": "Medication", "text": "Take evening Calcium tablet on time", "impact": "-4% Debt", "completed": False},
        {"id": 2, "userId": "caregiver_1", "category": "Sleep", "text": "Turn off mobile phone screen by 10:15 PM", "impact": "-6% Debt", "completed": True},
        {"id": 3, "userId": "caregiver_1", "category": "Activity", "text": "Perform 5-min seated Cat-Cow stretch break", "impact": "-3% Debt", "completed": False},
        {"id": 4, "userId": "caregiver_1", "category": "Checkup", "text": "Schedule 6-month routine blood sugar test", "impact": "-8% Debt", "completed": False},
        {"id": 5, "userId": "caregiver_1", "category": "Hydration", "text": "Drink warm lemon-water glass before 4 PM", "impact": "-2% Debt", "completed": True}
    ],
    "familyConnections": {
        "caregiver_1": {
            "guardianId": "guardian_1",
            "guardianName": "Priya",
            "consent": {
                "overallWellness": True,
                "mood": True,
                "sleep": True,
                "activity": True,
                "medicationDetails": False,
                "aiConversations": False,
                "privateHealthNotes": False
            }
        }
    },
    "guardianActivity": [
        {"id": 1, "text": "Medication taken (Vitamin D3)", "time": "08:02 AM", "type": "med"},
        {"id": 2, "text": "Water intake logged", "time": "10:15 AM", "type": "water"},
        {"id": 3, "text": "Mood updated (Good)", "time": "11:32 AM", "type": "mood"},
        {"id": 4, "text": "Health data updated", "time": "12:10 PM", "type": "health"}
    ]
}


class DataStore:
    def __init__(self):
        self.file_path = DATA_STORE_PATH
        self.file_path.parent.mkdir(parents=True, exist_ok=True)
        if not self.file_path.exists():
            self._save_local(INITIAL_DATA)
        self.data = self._load()

    def _load(self) -> Dict[str, Any]:
        if mongo_initialized and mongo_db is not None:
            try:
                state_doc = mongo_db["saarthi_state"].find_one({"_id": "main"})
                if state_doc and isinstance(state_doc.get("data"), dict):
                    return state_doc["data"]
                # Seed MongoDB Atlas on first run without overwriting existing data
                local_data = self._load_local()
                self._save_mongo(local_data)
                return local_data
            except Exception as e:
                print(f"[MongoDB Load Error] {e}")
        return self._load_local()

    def _load_local(self) -> Dict[str, Any]:
        try:
            with open(self.file_path, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return INITIAL_DATA

    def _save_local(self, data: Dict[str, Any]):
        try:
            with open(self.file_path, "w", encoding="utf-8") as f:
                json.dump(data, f, indent=2, ensure_ascii=False)
        except Exception as e:
            print(f"[DataStore Error] Failed saving to {self.file_path}: {e}")

    def _save_mongo(self, data: Dict[str, Any]):
        if not (mongo_initialized and mongo_db is not None):
            return
        try:
            mongo_db["saarthi_state"].replace_one(
                {"_id": "main"},
                {"_id": "main", "data": data},
                upsert=True
            )
            # Also mirror key collections cleanly for MongoDB Atlas inspection
            for col_name in ["users", "healthProfiles"]:
                col_dict = data.get(col_name)
                if isinstance(col_dict, dict):
                    for doc_id, doc_val in col_dict.items():
                        if isinstance(doc_val, dict):
                            mongo_db[col_name].replace_one(
                                {"_id": str(doc_id)},
                                {"_id": str(doc_id), **doc_val},
                                upsert=True
                            )
        except Exception as e:
            print(f"[MongoDB Save Error] {e}")

    def _save(self, data: Dict[str, Any]):
        self._save_local(data)
        self._save_mongo(data)

    # Generic Collection Methods
    def get_collection(self, collection_name: str) -> Any:
        return self.data.get(collection_name, [])

    def get_document(self, collection_name: str, doc_id: str) -> Optional[Dict[str, Any]]:
        col = self.data.get(collection_name)
        if isinstance(col, dict):
            return col.get(doc_id)
        elif isinstance(col, list):
            for item in col:
                if str(item.get("id")) == str(doc_id):
                    return item
        return None

    def set_document(self, collection_name: str, doc_id: str, payload: Dict[str, Any]) -> Dict[str, Any]:
        if collection_name not in self.data:
            self.data[collection_name] = {}

        col = self.data[collection_name]
        if isinstance(col, dict):
            if doc_id in col:
                col[doc_id].update(payload)
            else:
                payload["id"] = doc_id
                col[doc_id] = payload
            self._save(self.data)
            return col[doc_id]
        elif isinstance(col, list):
            found = False
            for i, item in enumerate(col):
                if str(item.get("id")) == str(doc_id):
                    col[i].update(payload)
                    found = True
                    break
            if not found:
                payload["id"] = doc_id
                col.append(payload)
            self._save(self.data)
            return payload
        return payload

    def add_item_to_list(self, collection_name: str, item: Dict[str, Any]) -> Dict[str, Any]:
        if collection_name not in self.data or not isinstance(self.data[collection_name], list):
            self.data[collection_name] = []
        if "id" not in item:
            item["id"] = int(time.time() * 1000)
        self.data[collection_name].insert(0, item)
        self._save(self.data)
        return item

    def delete_item_from_list(self, collection_name: str, item_id: Any) -> bool:
        if collection_name in self.data and isinstance(self.data[collection_name], list):
            orig_len = len(self.data[collection_name])
            self.data[collection_name] = [
                i for i in self.data[collection_name] if str(i.get("id")) != str(item_id)
            ]
            if len(self.data[collection_name]) != orig_len:
                self._save(self.data)
                return True
        return False


# Global Store Instance
store = DataStore()


# High-Level Firebase / Data Access Functions
def get_user_profile(user_id: str = "caregiver_1") -> Dict[str, Any]:
    if firebase_initialized and db_client:
        try:
            doc = db_client.collection("healthProfiles").document(user_id).get()
            if doc.exists:
                return doc.to_dict()
        except Exception as e:
            print(f"[Firebase Read Error] {e}")
    doc = store.get_document("healthProfiles", user_id)
    if doc:
        return doc
    if user_id == "caregiver_1":
        return INITIAL_DATA["healthProfiles"]["caregiver_1"]
    return {}


def update_user_profile(user_id: str, fields: Dict[str, Any]) -> Dict[str, Any]:
    updated = store.set_document("healthProfiles", user_id, fields)
    if firebase_initialized and db_client:
        try:
            db_client.collection("healthProfiles").document(user_id).set(updated, merge=True)
        except Exception as e:
            print(f"[Firebase Write Error] {e}")
    return updated


def get_reminders(user_id: str = "caregiver_1") -> List[Dict[str, Any]]:
    if firebase_initialized and db_client:
        try:
            docs = db_client.collection("reminders").where("userId", "==", user_id).stream()
            results = [d.to_dict() for d in docs]
            if results:
                return results
        except Exception as e:
            print(f"[Firebase Reminders Read Error] {e}")
    all_meds = store.get_collection("medications") or []
    return [m for m in all_meds if m.get("userId", "caregiver_1") == user_id]


def add_reminder(reminder_dict: Dict[str, Any], user_id: str = "caregiver_1") -> Dict[str, Any]:
    reminder_dict["userId"] = user_id
    if "id" not in reminder_dict:
        reminder_dict["id"] = int(time.time() * 1000)
    created = store.add_item_to_list("medications", reminder_dict)
    if firebase_initialized and db_client:
        try:
            db_client.collection("reminders").document(str(created["id"])).set(created)
        except Exception as e:
            print(f"[Firebase Reminder Add Error] {e}")
    return created


def update_reminder(reminder_id: int, updates: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    meds = store.get_collection("medications")
    updated_item = None
    for item in meds:
        if str(item.get("id")) == str(reminder_id):
            item.update(updates)
            updated_item = item
            break
    if updated_item:
        store._save(store.data)
        if firebase_initialized and db_client:
            try:
                db_client.collection("reminders").document(str(reminder_id)).set(updated_item, merge=True)
            except Exception as e:
                print(f"[Firebase Reminder Update Error] {e}")
    return updated_item


def delete_reminder(reminder_id: int) -> bool:
    success = store.delete_item_from_list("medications", reminder_id)
    if firebase_initialized and db_client:
        try:
            db_client.collection("reminders").document(str(reminder_id)).delete()
        except Exception as e:
            print(f"[Firebase Reminder Delete Error] {e}")
    return success


def get_sleep_records(user_id: str = "caregiver_1") -> List[Dict[str, Any]]:
    records = store.get_collection("sleepRecords") or []
    return [r for r in records if r.get("userId", "caregiver_1") == user_id]


def add_sleep_record(record: Dict[str, Any], user_id: str = "caregiver_1") -> Dict[str, Any]:
    record["userId"] = user_id
    item = store.add_item_to_list("sleepRecords", record)
    if firebase_initialized and db_client:
        try:
            db_client.collection("sleepRecords").document(str(item["id"])).set(item)
        except Exception as e:
            print(f"[Firebase Sleep Add Error] {e}")
    return item


def get_activity_records(user_id: str = "caregiver_1") -> List[Dict[str, Any]]:
    records = store.get_collection("activityRecords") or []
    return [r for r in records if r.get("userId", "caregiver_1") == user_id]


def add_activity_record(record: Dict[str, Any], user_id: str = "caregiver_1") -> Dict[str, Any]:
    record["userId"] = user_id
    item = store.add_item_to_list("activityRecords", record)
    if firebase_initialized and db_client:
        try:
            db_client.collection("activityRecords").document(str(item["id"])).set(item)
        except Exception as e:
            print(f"[Firebase Activity Add Error] {e}")
    return item


def get_family_consent(user_id: str = "caregiver_1") -> Dict[str, Any]:
    conn = store.get_document("familyConnections", user_id)
    if conn and "consent" in conn:
        return conn["consent"]
    return INITIAL_DATA["familyConnections"]["caregiver_1"]["consent"]


def update_family_consent(consent_dict: Dict[str, Any], user_id: str = "caregiver_1") -> Dict[str, Any]:
    conn = store.get_document("familyConnections", user_id) or {"guardianId": "guardian_1", "guardianName": "Priya"}
    conn["consent"] = consent_dict
    store.set_document("familyConnections", user_id, conn)
    if firebase_initialized and db_client:
        try:
            db_client.collection("familyConnections").document(user_id).set(conn, merge=True)
        except Exception as e:
            print(f"[Firebase Consent Update Error] {e}")
    return consent_dict


def get_health_debt_tasks(user_id: str = "caregiver_1") -> List[Dict[str, Any]]:
    tasks = store.get_collection("healthDebtTasks") or []
    user_tasks = [t for t in tasks if t.get("userId", "caregiver_1") == user_id]
    if not user_tasks and user_id != "caregiver_1":
        return []
    return user_tasks


def toggle_health_debt_task(task_id: int, completed: Optional[bool] = None) -> Optional[Dict[str, Any]]:
    tasks = store.get_collection("healthDebtTasks")
    updated = None
    for t in tasks:
        if t.get("id") == task_id:
            t["completed"] = not t["completed"] if completed is None else completed
            updated = t
            break
    if updated:
        store._save(store.data)
        if firebase_initialized and db_client:
            try:
                db_client.collection("healthDebtTasks").document(str(task_id)).set(updated, merge=True)
            except Exception as e:
                print(f"[Firebase Task Toggle Error] {e}")
    return updated


def save_burnout_score(score_record: Dict[str, Any], user_id: str = "caregiver_1") -> Dict[str, Any]:
    score_record["userId"] = user_id
    score_record["timestamp"] = int(time.time() * 1000)
    item = store.add_item_to_list("burnoutScores", score_record)
    if firebase_initialized and db_client:
        try:
            db_client.collection("burnoutScores").add(score_record)
        except Exception as e:
            print(f"[Firebase CBI Save Error] {e}")
    return item


def get_burnout_history(user_id: str = "caregiver_1") -> List[Dict[str, Any]]:
    if firebase_initialized and db_client:
        try:
            docs = db_client.collection("burnoutScores").where("userId", "==", user_id).order_by("timestamp", direction=firestore.Query.DESCENDING).limit(10).stream()
            results = [d.to_dict() for d in docs]
            if results:
                return results
        except Exception as e:
            print(f"[Firebase CBI History Error] {e}")
    return store.get_collection("burnoutScores") or []


def save_health_debt_record(debt_record: Dict[str, Any], user_id: str = "caregiver_1") -> Dict[str, Any]:
    debt_record["userId"] = user_id
    debt_record["timestamp"] = int(time.time() * 1000)
    item = store.add_item_to_list("healthDebtRecords", debt_record)
    if firebase_initialized and db_client:
        try:
            db_client.collection("healthDebtRecords").add(debt_record)
        except Exception as e:
            print(f"[Firebase Debt Save Error] {e}")
    return item


def get_health_debt_history(user_id: str = "caregiver_1") -> List[Dict[str, Any]]:
    if firebase_initialized and db_client:
        try:
            docs = db_client.collection("healthDebtRecords").where("userId", "==", user_id).order_by("timestamp", direction=firestore.Query.DESCENDING).limit(10).stream()
            results = [d.to_dict() for d in docs]
            if results:
                return results
        except Exception as e:
            print(f"[Firebase Debt History Error] {e}")
    return store.get_collection("healthDebtRecords") or []


def save_anomaly_record(anomaly_data: Dict[str, Any], user_id: str = "caregiver_1") -> Dict[str, Any]:
    anomaly_data["userId"] = user_id
    anomaly_data["timestamp"] = int(time.time() * 1000)
    item = store.add_item_to_list("anomalies", anomaly_data)
    if firebase_initialized and db_client:
        try:
            db_client.collection("anomalies").add(anomaly_data)
        except Exception as e:
            print(f"[Firebase Anomaly Save Error] {e}")
    return item


def save_recommendations(rec_data: Dict[str, Any], user_id: str = "caregiver_1") -> Dict[str, Any]:
    rec_data["userId"] = user_id
    rec_data["timestamp"] = int(time.time() * 1000)
    store.set_document("recommendations", user_id, rec_data)
    if firebase_initialized and db_client:
        try:
            db_client.collection("recommendations").document(user_id).set(rec_data, merge=True)
        except Exception as e:
            print(f"[Firebase Rec Save Error] {e}")
    return rec_data


def get_saved_recommendations(user_id: str = "caregiver_1") -> Optional[Dict[str, Any]]:
    if firebase_initialized and db_client:
        try:
            doc = db_client.collection("recommendations").document(user_id).get()
            if doc.exists:
                return doc.to_dict()
        except Exception as e:
            print(f"[Firebase Rec Read Error] {e}")
    return store.get_document("recommendations", user_id)


def save_notification(notif: Dict[str, Any], user_id: str = "caregiver_1") -> Dict[str, Any]:
    notif["userId"] = user_id
    notif["timestamp"] = int(time.time() * 1000)
    item = store.add_item_to_list("notifications", notif)
    if firebase_initialized and db_client:
        try:
            db_client.collection("notifications").add(notif)
        except Exception as e:
            print(f"[Firebase Notif Save Error] {e}")
    return item


def get_notifications(user_id: str = "caregiver_1") -> List[Dict[str, Any]]:
    if firebase_initialized and db_client:
        try:
            docs = db_client.collection("notifications").where("userId", "==", user_id).limit(20).stream()
            results = [d.to_dict() for d in docs]
            if results:
                return results
        except Exception as e:
            print(f"[Firebase Notif Read Error] {e}")
    return store.get_collection("notifications") or []


def dismiss_reminder(reminder_id: int, user_id: str = "caregiver_1") -> Optional[Dict[str, Any]]:
    return update_reminder(reminder_id, {"dismissed": True, "dismissedAt": int(time.time() * 1000)})

