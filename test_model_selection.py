"""
Quick test to verify different models produce different results.
Run this after starting the server.
"""
import requests

API_URL = "http://127.0.0.1:5056"

# Test case with borderline/mixed signals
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

models = ["decision_tree", "random_forest", "extra_trees", "knn", "linear_svc"]

print("Testing model selection with borderline case:")
print("=" * 60)

results = {}
for model_key in models:
    try:
        payload = {**test_data, "model_key": model_key}
        response = requests.post(f"{API_URL}/predict", json=payload)
        
        if response.status_code == 200:
            data = response.json()
            prediction = data["predictions"][0]
            model_used = data["model_used"]
            results[model_key] = prediction
            
            status_map = {0: "Good", 1: "Moderate", 2: "Needs Attention"}
            print(f"{model_key:15} → {status_map.get(prediction, prediction):20} (model_used: {model_used})")
        else:
            print(f"{model_key:15} → ERROR: {response.status_code}")
            print(f"  {response.text}")
    except Exception as e:
        print(f"{model_key:15} → ERROR: {e}")

print("=" * 60)

# Check if we got different results
unique_predictions = set(results.values())
if len(unique_predictions) > 1:
    print(f"✓ SUCCESS: Models produced {len(unique_predictions)} different predictions!")
    print(f"  Predictions: {unique_predictions}")
else:
    print(f"⚠ WARNING: All models produced the same prediction: {unique_predictions}")
    print("  Try a more borderline case or check if models are truly different.")
