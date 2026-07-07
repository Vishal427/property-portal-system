import json
from pathlib import Path
from typing import List

import joblib
import pandas as pd

from app.schemas import HouseFeatures

BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = BASE_DIR / "model" / "model.joblib"
METADATA_PATH = BASE_DIR / "model" / "metadata.json"


class ModelService:
    def __init__(self):
        self.model = self._load_model()
        self.metadata = self._load_metadata()

    def _load_model(self):
        if not MODEL_PATH.exists():
            raise FileNotFoundError("Model file not found. Run python app/train.py first.")
        return joblib.load(MODEL_PATH)

    def _load_metadata(self):
        if not METADATA_PATH.exists():
            return {
                "model_name": "linear_regression",
                "feature_names": [
                    "square_footage",
                    "bedrooms",
                    "bathrooms",
                    "year_built",
                    "lot_size",
                    "distance_to_city_center",
                    "school_rating",
                ],
                "r2_score": None,
                "mae": None,
                "rmse": None,
                "intercept": None,
                "coefficients": {},
            }
        with METADATA_PATH.open("r", encoding="utf-8") as fh:
            return json.load(fh)

    def predict(self, houses: List[HouseFeatures]):
        df = pd.DataFrame([house.model_dump() for house in houses])
        df = df.reindex(columns=self.metadata["feature_names"], fill_value=0)
        predictions = self.model.predict(df)
        return predictions.tolist()


model_service = ModelService()
