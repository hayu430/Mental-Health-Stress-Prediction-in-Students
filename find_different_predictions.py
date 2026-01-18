"""
Test multiple borderline cases to find where models disagree.
"""
import joblib
import pandas as pd
from pathlib import Path

models_dir = Path("ml/models")
model_files = {
    "decision_tree": models_dir / "mental_health_model_decisiontree.pkl",
    "random_forest": models_dir / "mental_health_model.pkl",
    "extra_trees": models_dir / "mental_health_model_extratrees.pkl",
    "knn": models_dir / "mental_health_model_knn.pkl",
    "linear_svc": models_dir / "mental_health_model_linearsvc.pkl",
}

# Load all models
models = {}
for name, path in model_files.items():
    if path.exists():
        models[name] = joblib.load(path)

status_map = {0: "Good", 1: "Moderate", 2: "Needs Attention"}

# Test cases with varying levels of ambiguity
test_cases = [
    {
        "name": "Case 1: Everything medium",
        "data": {
            "Age": 20, "Gender": "Female", "GPA": 2.5,
            "Stress_Level": 3, "Anxiety_Score": 10, "Depression_Score": 13,
            "Sleep_Hours": 6, "Steps_Per_Day": 5000,
            "Mood_Description": "Tired", "Sentiment_Score": 0.0
        }
    },
    {
        "name": "Case 2: Low stress, high depression",
        "data": {
            "Age": 20, "Gender": "Female", "GPA": 2.8,
            "Stress_Level": 2, "Anxiety_Score": 15, "Depression_Score": 18,
            "Sleep_Hours": 4.5, "Steps_Per_Day": 2000,
            "Mood_Description": "Sad", "Sentiment_Score": -0.4
        }
    },
    {
        "name": "Case 3: High stress, good lifestyle",
        "data": {
            "Age": 22, "Gender": "Male", "GPA": 3.5,
            "Stress_Level": 5, "Anxiety_Score": 8, "Depression_Score": 5,
            "Sleep_Hours": 8, "Steps_Per_Day": 10000,
            "Mood_Description": "Motivated", "Sentiment_Score": 0.6
        }
    },
    {
        "name": "Case 4: Borderline good",
        "data": {
            "Age": 19, "Gender": "Other", "GPA": 3.8,
            "Stress_Level": 2, "Anxiety_Score": 3, "Depression_Score": 2,
            "Sleep_Hours": 7.5, "Steps_Per_Day": 8000,
            "Mood_Description": "Happy", "Sentiment_Score": 0.7
        }
    },
    {
        "name": "Case 5: Low everything",
        "data": {
            "Age": 21, "Gender": "Male", "GPA": 3.2,
            "Stress_Level": 1, "Anxiety_Score": 1, "Depression_Score": 1,
            "Sleep_Hours": 7, "Steps_Per_Day": 7000,
            "Mood_Description": "Happy", "Sentiment_Score": 0.8
        }
    },
    {
        "name": "Case 6: High everything",
        "data": {
            "Age": 23, "Gender": "Female", "GPA": 2.0,
            "Stress_Level": 5, "Anxiety_Score": 21, "Depression_Score": 27,
            "Sleep_Hours": 3, "Steps_Per_Day": 1000,
            "Mood_Description": "Sad", "Sentiment_Score": -0.8
        }
    },
    {
        "name": "Case 7: Moderate stress, mixed signals",
        "data": {
            "Age": 20, "Gender": "Male", "GPA": 3.0,
            "Stress_Level": 3, "Anxiety_Score": 12, "Depression_Score": 8,
            "Sleep_Hours": 5.5, "Steps_Per_Day": 4000,
            "Mood_Description": "Anxious", "Sentiment_Score": 0.2
        }
    },
]

print("Testing multiple cases to find where models disagree:")
print("=" * 80)

disagreement_found = False

for test_case in test_cases:
    print(f"\n{test_case['name']}")
    print("-" * 80)
    
    X = pd.DataFrame([test_case['data']])
    results = {}
    
    for model_name, model in models.items():
        try:
            prediction = model.predict(X)[0]
            results[model_name] = prediction
            print(f"  {model_name:15} → {status_map.get(prediction, prediction)}")
        except Exception as e:
            print(f"  {model_name:15} → ERROR: {e}")
    
    # Check if models disagree
    unique_predictions = set(results.values())
    if len(unique_predictions) > 1:
        print(f"  ✓ DISAGREEMENT! {len(unique_predictions)} different predictions")
        disagreement_found = True
    else:
        print(f"  ✗ All agree: {status_map.get(list(unique_predictions)[0], list(unique_predictions)[0])}")

print("\n" + "=" * 80)
if disagreement_found:
    print("✓ Found cases where models disagree!")
else:
    print("✗ All models agree on all test cases.")
    print("  This suggests the models learned very similar patterns.")
