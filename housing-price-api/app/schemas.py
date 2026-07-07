from typing import List

from pydantic import BaseModel


class HouseFeatures(BaseModel):
    square_footage: float
    bedrooms: int
    bathrooms: float
    year_built: int
    lot_size: float
    distance_to_city_center: float
    school_rating: float


class PredictRequest(BaseModel):
    houses: List[HouseFeatures]


class PredictResponse(BaseModel):
    predictions: List[float]
