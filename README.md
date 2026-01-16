# Mental Health ML + Backend API

## What this repo contains
- Training notebooks and scripts under `ml/`
- Saved scikit-learn models under `ml/models/`
- A FastAPI backend to serve predictions: `ml/src/server.py`

## Start the backend (Windows)
Recommended (works even if `python` is not on PATH):
- `powershell -NoProfile -ExecutionPolicy Bypass -File .\run_server.ps1`

CMD alternative:
- `run_server.cmd`

Alternative (manual):
1) Activate your venv:
- PowerShell:
  - `.\venv\Scripts\Activate.ps1`

2) Install dependencies:
- `pip install -r requirements.txt`

3) Run the API:
- From repo root:
  - `python -m uvicorn ml.src.server:app --reload --host 127.0.0.1 --port 8000`

If port `8000` fails on your PC (Windows can sometimes block specific ports), try another port:
- `python -m uvicorn ml.src.server:app --reload --host 127.0.0.1 --port 5056`

Open:
- `http://127.0.0.1:8000/health`
- Swagger UI: `http://127.0.0.1:8000/docs`

Useful endpoints:
- `GET /models` (lists available `.pkl` files)
- `GET /model-info` (shows expected input columns when available)

## Choosing which model to serve
By default, the server will use `ml/models/mental_health_model_decisiontree.pkl` if present, otherwise it falls back to `ml/models/mental_health_model.pkl`.

You can override via environment variables:
- `MODEL_KEY` one of: `decision_tree`, `random_forest`, `extra_trees`, `knn`, `linear_svc`
- `MODEL_PATH` path to a `.pkl` file (absolute or relative to repo root)

Examples:
- PowerShell:
  - `$env:MODEL_KEY = "random_forest"`
  - `uvicorn ml.src.server:app --reload`

## Predict endpoint
### POST /predict
Send either a single row (one JSON object) or many rows.

Single row example:
```json
{
  "Age": 25,
  "Gender": "Male",
  "Country": "India",
  "Work_Stress": "High"
}
```

Multi-row example:
```json
{
  "rows": [
    {"Age": 25, "Gender": "Male"},
    {"Age": 40, "Gender": "Female"}
  ]
}
```

Response includes:
- `predictions`: predicted `Mental_Health_Status`
- `probabilities` + `classes` when the model supports `predict_proba`

Note: the required feature keys depend on what the model was trained with (see the columns used in `ml/notebooks/train.ipynb`).
