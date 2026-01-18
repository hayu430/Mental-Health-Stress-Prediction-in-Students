"""
Standalone script to create ensemble models.
Run this instead of the notebook cells if you get errors.

Usage:
    python create_ensemble.py
"""
import pandas as pd
from pathlib import Path
from sklearn.model_selection import train_test_split
from sklearn.ensemble import VotingClassifier
from sklearn.metrics import (
    accuracy_score,
    balanced_accuracy_score,
    f1_score,
    classification_report,
)
import joblib

print("="*80)
print("ENSEMBLE MODEL CREATOR")
print("="*80)

# 1. Load data
print("\n[1/5] Loading data...")
DATA_PATH = Path('ml/data/raw/mental_health_dataset.csv')
if not DATA_PATH.exists():
    print(f"ERROR: Data file not found at {DATA_PATH}")
    print("Make sure you're running this from the project root directory.")
    exit(1)

df = pd.read_csv(DATA_PATH)
df = df.drop(columns=["Student_ID", "Daily_Reflections"])

X = df.drop(columns=["Mental_Health_Status"])
y = df["Mental_Health_Status"]

# Create train/test split (same as notebook)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

print(f"✓ Data loaded: {X_train.shape[0]} train, {X_test.shape[0]} test samples")

# 2. Load trained models
print("\n[2/5] Loading trained models...")
MODELS_DIR = Path('ml/models')

model_paths = {
    'decision_tree': MODELS_DIR / 'mental_health_model_decisiontree.pkl',
    'random_forest': MODELS_DIR / 'mental_health_model.pkl',
    'extra_trees': MODELS_DIR / 'mental_health_model_extratrees.pkl',
    'knn': MODELS_DIR / 'mental_health_model_knn.pkl',
    'linear_svc': MODELS_DIR / 'mental_health_model_linearsvc.pkl',
}

loaded_models = []
for name, path in model_paths.items():
    if path.exists():
        model = joblib.load(path)
        loaded_models.append((name, model))
        print(f"  ✓ Loaded {name}")
    else:
        print(f"  ✗ Not found: {name}")

if len(loaded_models) < 2:
    print("\nERROR: Need at least 2 models for ensemble.")
    print("Run the notebook to train models first.")
    exit(1)

print(f"\n✓ Loaded {len(loaded_models)} models")

# 3. Create Hard Voting Ensemble
print("\n[3/5] Creating Hard Voting Ensemble...")
ensemble_hard = VotingClassifier(
    estimators=loaded_models,
    voting='hard',
    n_jobs=-1
)

ensemble_hard.fit(X_train, y_train)
y_pred_hard = ensemble_hard.predict(X_test)

acc_hard = accuracy_score(y_test, y_pred_hard)
bacc_hard = balanced_accuracy_score(y_test, y_pred_hard)
macro_f1_hard = f1_score(y_test, y_pred_hard, average="macro")
weighted_f1_hard = f1_score(y_test, y_pred_hard, average="weighted")

print(f"  Accuracy: {acc_hard:.4f}")
print(f"  Balanced Accuracy: {bacc_hard:.4f}")
print(f"  Macro F1: {macro_f1_hard:.4f}")
print(f"  Weighted F1: {weighted_f1_hard:.4f}")

# Save
ENSEMBLE_HARD_PATH = MODELS_DIR / 'mental_health_model_ensemble_hard.pkl'
joblib.dump(ensemble_hard, ENSEMBLE_HARD_PATH)
print(f"\n✓ Saved to: {ENSEMBLE_HARD_PATH}")

# 4. Create Soft Voting Ensemble
print("\n[4/5] Creating Soft Voting Ensemble...")
try:
    ensemble_soft = VotingClassifier(
        estimators=loaded_models,
        voting='soft',
        n_jobs=-1
    )
    
    ensemble_soft.fit(X_train, y_train)
    y_pred_soft = ensemble_soft.predict(X_test)
    
    acc_soft = accuracy_score(y_test, y_pred_soft)
    bacc_soft = balanced_accuracy_score(y_test, y_pred_soft)
    macro_f1_soft = f1_score(y_test, y_pred_soft, average="macro")
    weighted_f1_soft = f1_score(y_test, y_pred_soft, average="weighted")
    
    print(f"  Accuracy: {acc_soft:.4f}")
    print(f"  Balanced Accuracy: {bacc_soft:.4f}")
    print(f"  Macro F1: {macro_f1_soft:.4f}")
    print(f"  Weighted F1: {weighted_f1_soft:.4f}")
    
    # Save
    ENSEMBLE_SOFT_PATH = MODELS_DIR / 'mental_health_model_ensemble_soft.pkl'
    joblib.dump(ensemble_soft, ENSEMBLE_SOFT_PATH)
    print(f"\n✓ Saved to: {ENSEMBLE_SOFT_PATH}")
    
except Exception as e:
    print(f"  ✗ Soft voting failed: {e}")
    print("  This is OK - some models don't support predict_proba")
    acc_soft = None

# 5. Compare all models
print("\n[5/5] Model Comparison")
print("="*80)

comparison = []
for name, model in loaded_models:
    pred = model.predict(X_test)
    comparison.append({
        'Model': name,
        'Type': 'Individual',
        'Accuracy': f"{accuracy_score(y_test, pred):.4f}",
        'Balanced_Acc': f"{balanced_accuracy_score(y_test, pred):.4f}",
    })

comparison.append({
    'Model': 'ensemble_hard',
    'Type': 'Ensemble',
    'Accuracy': f"{acc_hard:.4f}",
    'Balanced_Acc': f"{bacc_hard:.4f}",
})

if acc_soft is not None:
    comparison.append({
        'Model': 'ensemble_soft',
        'Type': 'Ensemble',
        'Accuracy': f"{acc_soft:.4f}",
        'Balanced_Acc': f"{bacc_soft:.4f}",
    })

comparison_df = pd.DataFrame(comparison)
print(comparison_df.to_string(index=False))

print("\n" + "="*80)
print("✓ ENSEMBLE MODELS CREATED SUCCESSFULLY!")
print("="*80)
print("\nNext steps:")
print("1. Restart your backend server")
print("2. Select 'Ensemble (Hard Vote)' or 'Ensemble (Soft Vote)' in your app")
print("3. Compare predictions with individual models")
