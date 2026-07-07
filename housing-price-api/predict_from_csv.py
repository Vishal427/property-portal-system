import json
from pathlib import Path

import joblib
import pandas as pd

# Paths
BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "model" / "model.joblib"
METADATA_PATH = BASE_DIR / "model" / "metadata.json"
TEST_CSV = Path(r"C:\Users\91895\Downloads\Test Data For Prediction.csv")
OUT_JSON = BASE_DIR / "predictions.json"

if not MODEL_PATH.exists():
    raise FileNotFoundError(f"Model not found at {MODEL_PATH}. Run python app/train.py first.")
if not TEST_CSV.exists():
    raise FileNotFoundError(f"Test CSV not found at {TEST_CSV}")

model = joblib.load(MODEL_PATH)
with METADATA_PATH.open("r", encoding="utf-8") as fh:
    metadata = json.load(fh)

feature_names = metadata.get("feature_names")
if not feature_names:
    raise RuntimeError("Feature names missing from metadata")

# Read CSV and map columns
df = pd.read_csv(TEST_CSV)
# Ensure column names match expected (allow aliasing if necessary)
columns_map = {
    "square_footage": ["square_footage", "area", "sqft"],
    "bedrooms": ["bedrooms"],
    "bathrooms": ["bathrooms"],
    "year_built": ["year_built"],
    "lot_size": ["lot_size"],
    "distance_to_city_center": ["distance_to_city_center"],
    "school_rating": ["school_rating"],
}

# Build df2 with required features in order
rows = []
for _, row in df.iterrows():
    item = {}
    for feat in feature_names:
        # try to find a matching column in the source row
        candidates = columns_map.get(feat, [feat])
        val = None
        for c in candidates:
            if c in row and not pd.isna(row[c]):
                val = row[c]
                break
        if val is None:
            # fallback: zero
            val = 0
        item[feat] = float(val)
    rows.append(item)

X = pd.DataFrame(rows, columns=feature_names)
preds = model.predict(X)

result = {"predictions": preds.tolist()}
with OUT_JSON.open("w", encoding="utf-8") as fh:
    json.dump(result, fh, indent=2)

print(json.dumps(result, indent=2))
print(f"Saved predictions to: {OUT_JSON}")
