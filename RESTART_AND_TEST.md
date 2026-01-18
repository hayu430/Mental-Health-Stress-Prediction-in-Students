# How to Restart Server and Test the Fix

## Step 1: Stop Current Server
If your server is running in a terminal:
- Press `Ctrl + C` to stop it

## Step 2: Restart the Server

### Option A: Using PowerShell Script (Recommended)
```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\run_server.ps1
```

### Option B: Using CMD Script
```cmd
run_server.cmd
```

### Option C: Manual
```bash
# Activate venv
.\venv\Scripts\Activate.ps1

# Run server
python -m uvicorn ml.src.server:app --reload --host 127.0.0.1 --port 5056
```

## Step 3: Verify Server is Running
Open in browser: http://127.0.0.1:5056/health

Should see:
```json
{
  "status": "ok",
  "model_path": "...",
  "model_type": "Pipeline"
}
```

## Step 4: Test Model Selection

### Quick Test (Command Line)
```bash
python test_model_selection.py
```

### Full Test (Frontend)
1. Open your React app (usually http://localhost:5173 or similar)
2. Fill in the form with this borderline case:
   ```
   Age: 22
   Gender: Male
   GPA: 3.5
   Stress Level: 5
   Anxiety Score: 8
   Depression Score: 5
   Sleep Hours: 8
   Steps Per Day: 10000
   Mood: Motivated
   Sentiment: 0.6
   ```
3. **Select "Decision Tree"** → Click "Get Assessment" → Note the result
4. **Select "Random Forest"** → Click "Get Assessment" → Note the result
5. **Select "KNN"** → Click "Get Assessment" → Note the result

You should see different predictions!

## Expected Behavior

### Before Fix
- All models → Same result (e.g., all say "Needs Attention")
- `model_used` in response might show different names, but prediction is identical

### After Fix
- Different models → Different results
- Decision Tree might say "Needs Attention" (Status 2)
- Random Forest might say "Moderate" (Status 1)
- KNN might say "Moderate" (Status 1)

## Troubleshooting

### If models still produce same results:
1. Check server console for debug messages like:
   ```
   [DEBUG] Using model: decision_tree
   [DEBUG] Prediction result: [2] using decision_tree
   ```

2. Try a more extreme borderline case:
   ```
   Stress Level: 3
   Anxiety Score: 10
   Depression Score: 13
   Sleep Hours: 6
   Steps Per Day: 5000
   ```

3. Verify the model files exist:
   ```bash
   dir ml\models\*.pkl
   ```
   Should see:
   - mental_health_model_decisiontree.pkl
   - mental_health_model_knn.pkl
   - mental_health_model_linearsvc.pkl
   - mental_health_model_extratrees.pkl
   - mental_health_model.pkl (random forest)

### If you get "Model not found" errors:
Some model files might not exist. Check available models:
```bash
curl http://127.0.0.1:5056/models
```

Only test with models that appear in the "available" list.
