from __future__ import annotations

import os
from functools import lru_cache
from pathlib import Path
from typing import Any

import joblib
import pandas as pd
from fastapi import FastAPI, HTTPException
import uvicorn


def project_root() -> Path:
    # .../ml/src/server.py -> .../ (repo root)
    return Path(__file__).resolve().parents[2]


def models_dir() -> Path:
    return project_root() / "ml" / "models"


def available_models() -> dict[str, Path]:
    md = models_dir()
    candidates = {
        "decision_tree": md / "mental_health_model_decisiontree.pkl",
        "random_forest": md / "mental_health_model.pkl",
        "extra_trees": md / "mental_health_model_extratrees.pkl",
        "knn": md / "mental_health_model_knn.pkl",
        "linear_svc": md / "mental_health_model_linearsvc.pkl",
    }
    return {k: v for k, v in candidates.items() if v.exists()}


def pick_default_model_path() -> Path:
    # Default to the best-performing on the current split.
    avail = available_models()
    if "decision_tree" in avail:
        return avail["decision_tree"]
    if "random_forest" in avail:
        return avail["random_forest"]
    # fallback to any existing model
    if avail:
        return next(iter(avail.values()))
    return models_dir() / "mental_health_model_decisiontree.pkl"


def resolve_model_path() -> Path:
    # You can override which model to serve via env vars.
    # - MODEL_KEY: one of decision_tree/random_forest/extra_trees/knn/linear_svc
    # - MODEL_PATH: full/relative path to a .pkl
    model_path_env = os.getenv("MODEL_PATH")
    if model_path_env:
        p = Path(model_path_env)
        if not p.is_absolute():
            p = project_root() / p
        return p

    model_key = os.getenv("MODEL_KEY")
    if model_key:
        avail = available_models()
        if model_key not in avail:
            raise FileNotFoundError(
                f"MODEL_KEY='{model_key}' not found. Available: {sorted(avail.keys())}"
            )
        return avail[model_key]

    return pick_default_model_path()


@lru_cache(maxsize=1)
def load_model() -> Any:
    path = resolve_model_path()
    if not path.exists():
        avail = available_models()
        raise FileNotFoundError(
            f"Model file not found: {path}. Available models: {sorted(avail.keys())}"
        )
    return joblib.load(path)


def _get_feature_names_in(model: Any) -> list[str] | None:
    # Best-effort: scikit-learn estimators/pipelines often expose feature_names_in_.
    feature_names = getattr(model, "feature_names_in_", None)
    if feature_names is not None:
        return [str(x) for x in list(feature_names)]

    if hasattr(model, "named_steps"):
        preprocess = model.named_steps.get("preprocess")
        if preprocess is not None:
            feature_names = getattr(preprocess, "feature_names_in_", None)
            if feature_names is not None:
                return [str(x) for x in list(feature_names)]

    return None


def _get_classes(model: Any) -> list[Any] | None:
    classes = getattr(model, "classes_", None)
    if classes is not None:
        return list(classes)

    if hasattr(model, "named_steps"):
        # In the notebook, the final estimator step was typically called 'model'
        final_estimator = model.named_steps.get("model")
        if final_estimator is not None:
            classes = getattr(final_estimator, "classes_", None)
            if classes is not None:
                return list(classes)

    return None


app = FastAPI(title="Mental Health Prediction API", version="1.0.0")


@app.get("/")
def root() -> dict[str, Any]:
    return {
        "message": "Mental Health Prediction API is running",
        "docs": "/docs",
        "health": "/health",
        "predict": "/predict",
        "models": "/models",
        "model_info": "/model-info",
    }


@app.get("/health")
def health() -> dict[str, Any]:
    try:
        model_path = resolve_model_path()
        model = load_model()
        return {
            "status": "ok",
            "model_path": str(model_path),
            "model_type": type(model).__name__,
        }
    except Exception as exc:  # noqa: BLE001
        return {"status": "error", "error": str(exc)}


@app.get("/models")
def list_models() -> dict[str, Any]:
    avail = available_models()
    return {
        "available": {k: str(v) for k, v in avail.items()},
        "default": str(pick_default_model_path()),
    }


@app.get("/model-info")
def model_info() -> dict[str, Any]:
    model_path = resolve_model_path()
    model = load_model()

    classes = _get_classes(model)
    feature_names = _get_feature_names_in(model)

    return {
        "model_path": str(model_path),
        "model_type": type(model).__name__,
        "expected_features": feature_names,
        "classes": [int(c) if str(c).isdigit() else c for c in classes] if classes else None,
    }


@app.post("/predict")
def predict(payload: dict[str, Any]) -> dict[str, Any]:
    """Predict Mental_Health_Status.

    Body can be:
    - a single JSON object with feature keys, OR
    - {"rows": [ {...}, {...} ]}

    Returned:
    - predictions
    - probabilities (when supported)
    """

    try:
        model = load_model()

        rows = payload.get("rows") if isinstance(payload, dict) else None
        if rows is None:
            rows = [payload]

        if not isinstance(rows, list) or not rows or not all(isinstance(r, dict) for r in rows):
            raise HTTPException(
                status_code=400,
                detail="Invalid payload. Send a feature object or { 'rows': [feature_obj, ...] }.",
            )

        X_in = pd.DataFrame(rows)

        preds = model.predict(X_in)
        result: dict[str, Any] = {"predictions": [int(p) if str(p).isdigit() else p for p in preds]}

        if hasattr(model, "predict_proba"):
            proba = model.predict_proba(X_in)
            classes = getattr(model, "classes_", None)
            if classes is None and hasattr(model, "named_steps") and "model" in model.named_steps:
                classes = getattr(model.named_steps["model"], "classes_", None)

            if classes is None:
                result["probabilities"] = proba.tolist()
            else:
                result["classes"] = [int(c) if str(c).isdigit() else c for c in list(classes)]
                result["probabilities"] = proba.tolist()

        return result

    except HTTPException:
        raise
    except Exception as exc:  # noqa: BLE001
        raise HTTPException(status_code=500, detail=str(exc))


if __name__ == "__main__":
    # Convenience: lets you run `python server.py`.
    # Note: Windows may block some ports (e.g., 8000). Default to 5055.
    host = os.getenv("HOST", "127.0.0.1")
    port = int(os.getenv("PORT", "5056"))
    uvicorn.run(app, host=host, port=port)
