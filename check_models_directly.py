"""
Check if the saved models actually produce different predictions.
This bypasses the server to test the models directly.
"""
import joblib
import pandas as pd
from pathlib import Path

# Test data
test_data = {
    "Age": 22,
    "Gender": "Male",
    "GPA": 3.5,
    "Stress_Level": 5,
    "Anxiety_Score": 8,
    "Depression_Score": 5,
    "Sleep_Hours": 8,
    "Steps_Per_Day": 10000,
    "Mood_Description": "Motivated",
    "Sentiment_Score": 0.6
}

models_dir = Path("ml/models")
model_files = {
    "decision_tree": models_dir / "mental_health_model_decisiontree.pkl",
    "random_forest": models_dir / "mental_health_model.pkl",
    "extra_trees": models_dir / "mental_health_model_extratrees.pkl",
    "knn": models_dir / "mental_health_model_knn.pkl",
    "linear_svc": models_dir / "mental_health_model_linearsvc.pkl",
}

status_map = {0: "Good", 1: "Moderate", 2: "Needs Attention"}

print("Testing models directly (bypassing server):")
print("=" * 70)
print(f"Test data: Stress={test_data['Stress_Level']}, Anxiety={test_data['Anxiety_Score']}, "
      f"Depression={test_data['Depression_Score']}, Sleep={test_data['Sleep_Hours']}h")
print("=" * 70)

results = {}
for model_name, model_path in model_files.items():
    if not model_path.exists():
        print(f"{model_name:15} → Model file not found")
        continue
    
    try:
        # Load model
        model = joblib.load(model_path)
        
        # Create DataFrame with single row
        X = pd.DataFrame([test_data])
        
        # Predict
        prediction = model.predict(X)[0]
        results[model_name] = prediction
        
        print(f"{model_name:15} → {status_map.get(prediction, prediction):20} (value: {prediction})")
        
    except Exception as e:
        print(f"{model_name:15} → ERROR: {e}")

print("=" * 70)

# Check uniqueness
unique_predictions = set(results.values())
if len(unique_predictions) > 1:
    print(f"✓ Models ARE different! {len(unique_predictions)} unique predictions: {unique_predictions}")
    for pred in unique_predictions:
        models_with_pred = [k for k, v in results.items() if v == pred]
        print(f"  {status_map.get(pred, pred)}: {', '.join(models_with_pred)}")
else:
    print(f"✗ All models predict the same: {unique_predictions}")
    print("  This might be correct if the case is very clear-cut.")
    print("  Try more borderline cases to see differences.")
