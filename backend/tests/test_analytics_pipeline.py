"""
Saarthi AI Caregiver Wellness Companion - Comprehensive Test Suite
Tests:
1. Feature Engineering & Pandas Data Ingestion
2. Caregiver Burnout Index (CBI) Weighted Formula & Factor Breakdown
3. Dynamic Health Debt Tracker & Micro-Habit Paydown
4. Isolation Forest Multivariate Anomaly Detection
5. Personalized Non-Diagnostic Recommendation Engine
6. FastAPI Analytics & Recommendation API Endpoints
"""

import unittest
import numpy as np
import pandas as pd
from sklearn.ensemble import IsolationForest
from fastapi.testclient import TestClient

from backend.main import app
from backend.services.ai_analysis_engine import analyze_health_data, CBI_WEIGHTS
from backend.services.cbi_engine import calculate_cbi
from backend.services.health_debt_engine import calculate_health_debt
from backend.services.anomaly_engine import detect_lifestyle_anomalies
from backend.services.recommendation_engine import (
    generate_personalized_recommendations,
    generate_smart_reminders
)


class TestSaarthiAnalyticsPipeline(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.client = TestClient(app)

    # =========================================================================
    # 1. FEATURE ENGINEERING & PANDAS INGESTION
    # =========================================================================
    def test_01_pandas_feature_engineering_and_defaults(self):
        """Verifies Pandas DataFrame conversion, missing value handling, and baseline stats."""
        # Test full analysis run
        result = analyze_health_data("caregiver_1")
        self.assertIn("cbi", result)
        self.assertIn("healthDebt", result)
        self.assertIn("anomalies", result)

        cbi = result["cbi"]
        self.assertGreaterEqual(cbi["score"], 0)
        self.assertLessEqual(cbi["score"], 100)
        self.assertEqual(len(cbi["factorBreakdown"]), 5)

        # Verify baselines
        anomalies = result["anomalies"]
        baseline = anomalies["baselineSummary"]
        self.assertIn("averageSleep", baseline)
        self.assertIn("averageSteps", baseline)
        self.assertGreater(baseline["totalRecords"], 0)

    # =========================================================================
    # 2. CAREGIVER BURNOUT INDEX (CBI) MATHEMATICAL SCORING
    # =========================================================================
    def test_02_cbi_formula_and_factor_weights(self):
        """Verifies weighted composite formula for CBI and boundary behaviors."""
        weights = CBI_WEIGHTS
        self.assertAlmostEqual(sum(weights.values()), 1.0, places=5)

        # Test healthy case: 8h sleep, 8000 steps, low workload, low stress
        healthy_sleep = [{"duration_hours": 8.0, "quality": "Deep"}]
        healthy_activity = [{"steps": 8500, "active_minutes": 45}]
        healthy_daily = {"work_hours": 3.0, "chores_hours": 1.5, "stress_level": "Low"}

        cbi_low = calculate_cbi(healthy_sleep, healthy_activity, healthy_daily)
        self.assertLessEqual(cbi_low["score"], 35)
        self.assertIn(cbi_low["level"], ["Low", "Moderate"])

        # Test high strain case: 4.5h sleep, 1500 steps, 12h work+chores, high stress
        strained_sleep = [{"duration_hours": 4.5, "quality": "Poor"}]
        strained_activity = [{"steps": 1500, "active_minutes": 10}]
        strained_daily = {"work_hours": 8.0, "chores_hours": 4.5, "stress_level": "High"}

        cbi_high = calculate_cbi(strained_sleep, strained_activity, strained_daily)
        self.assertGreaterEqual(cbi_high["score"], 60)
        self.assertEqual(cbi_high["level"], "Elevated")
        self.assertTrue(len(cbi_high["personalizedSuggestions"]) > 0)

    # =========================================================================
    # 3. HEALTH DEBT SCORE & HABIT PAYDOWN
    # =========================================================================
    def test_03_health_debt_calculation_and_dynamic_reduction(self):
        """Verifies Health Debt balance calculation and reduction upon task completion."""
        tasks_initial = [
            {"id": 1, "category": "Medication", "completed": False},
            {"id": 2, "category": "Sleep", "completed": False},
            {"id": 3, "category": "Activity", "completed": False},
        ]
        meds = [{"id": 1, "enabled": True, "taken": False}]
        sleep_recs = [{"duration_hours": 6.0}]
        activity_recs = [{"steps": 3500}]

        debt_initial = calculate_health_debt(tasks_initial, meds, sleep_recs, activity_recs)
        score_initial = debt_initial["currentDebtPercent"]

        # Now simulate user completing 2 tasks
        tasks_completed = [
            {"id": 1, "category": "Medication", "completed": True},
            {"id": 2, "category": "Sleep", "completed": True},
            {"id": 3, "category": "Activity", "completed": False},
        ]
        debt_after = calculate_health_debt(tasks_completed, meds, sleep_recs, activity_recs)
        score_after = debt_after["currentDebtPercent"]

        # Health debt must reduce when tasks are completed
        self.assertLess(score_after, score_initial)

    # =========================================================================
    # 4. SCIKIT-LEARN ISOLATION FOREST ANOMALY DETECTION
    # =========================================================================
    def test_04_isolation_forest_anomaly_detection(self):
        """Verifies multivariate anomaly detection using Scikit-learn IsolationForest."""
        # Create normal cluster of 20 days: sleep ~ 7h, steps ~ 5500
        np.random.seed(42)
        normal_sleep = np.random.normal(7.0, 0.4, 20)
        normal_steps = np.random.normal(5500, 400, 20)

        # Inject extreme outlier: 3.0h sleep, 800 steps
        sleep_series = np.append(normal_sleep, [3.0])
        steps_series = np.append(normal_steps, [800.0])

        X = np.column_stack([sleep_series, steps_series])
        iso = IsolationForest(contamination=0.10, random_state=42)
        iso.fit(X)
        preds = iso.predict(X)

        # The last data point (outlier) must be classified as an anomaly (-1)
        self.assertEqual(preds[-1], -1)

    # =========================================================================
    # 5. PERSONALIZED RECOMMENDATIONS & SMART REMINDERS
    # =========================================================================
    def test_05_recommendation_grounding_and_safety(self):
        """Verifies recommendations are personalized and non-diagnostic."""
        recs = generate_personalized_recommendations(user_id="caregiver_1", language="en")
        self.assertIn("recommendations", recs)
        self.assertIn("disclaimer", recs)
        self.assertTrue(len(recs["recommendations"]) > 0)

        # Non-diagnostic disclaimer must be explicitly present
        self.assertIn("non-diagnostic", recs["disclaimer"].lower())

        # Smart reminders must generate valid alerts
        smart_reminders = generate_smart_reminders(user_id="caregiver_1")
        self.assertIsInstance(smart_reminders, list)
        self.assertTrue(len(smart_reminders) > 0)

    # =========================================================================
    # 6. FASTAPI ENDPOINTS VERIFICATION
    # =========================================================================
    def test_06_fastapi_analytics_endpoints(self):
        """Tests live FastAPI endpoints for CBI, Health Debt, and Anomalies."""
        # 1. POST /api/analytics/run-analysis
        res_run = self.client.post("/api/analytics/run-analysis?user_id=caregiver_1")
        self.assertEqual(res_run.status_code, 200)
        self.assertTrue(res_run.json().get("success"))

        # 2. GET /api/analytics/cbi
        res_cbi = self.client.get("/api/analytics/cbi?user_id=caregiver_1")
        self.assertEqual(res_cbi.status_code, 200)
        cbi_json = res_cbi.json()
        self.assertIn("score", cbi_json)
        self.assertIn("factorBreakdown", cbi_json)
        self.assertIn("personalizedSuggestions", cbi_json)

        # 3. GET /api/analytics/health-debt
        res_debt = self.client.get("/api/analytics/health-debt?user_id=caregiver_1")
        self.assertEqual(res_debt.status_code, 200)
        debt_json = res_debt.json()
        self.assertIn("currentDebtPercent", debt_json)
        self.assertIn("actionPlan", debt_json)

        # 4. POST /api/analytics/health-debt/toggle
        res_toggle = self.client.post(
            "/api/analytics/health-debt/toggle?user_id=caregiver_1",
            json={"task_id": 1, "completed": True}
        )
        self.assertEqual(res_toggle.status_code, 200)
        toggle_json = res_toggle.json()
        self.assertTrue(toggle_json.get("success"))

        # 5. GET /api/analytics/anomalies
        res_anom = self.client.get("/api/analytics/anomalies?user_id=caregiver_1")
        self.assertEqual(res_anom.status_code, 200)
        anom_json = res_anom.json()
        self.assertIn("anomaliesDetected", anom_json)
        self.assertIn("baselineSummary", anom_json)


if __name__ == "__main__":
    unittest.main()
