from pathlib import Path

import pandas as pd


DATA_PATH = Path(__file__).resolve().parent / "ml" / "data" / "raw" / "mental_health_dataset.csv"

data = pd.read_csv(DATA_PATH)
