from typing import Any

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field, ValidationError
from pydantic import field_validator
from pydantic.types import NonNegativeFloat
from pathlib import Path
import os
from fastapi.middleware.cors import CORSMiddleware


BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / '.env')

MODEL_API_URL = os.getenv('MODEL_API_URL', 'http://localhost:8000').rstrip('/')

app = FastAPI(title='Estimator Service')
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
class HouseFeatures(BaseModel):
    square_footage: NonNegativeFloat = Field(..., description='Square footage of the property')
    bedrooms: int = Field(..., ge=0, description='Number of bedrooms')
    bathrooms: NonNegativeFloat = Field(..., description='Number of bathrooms')
    year_built: int = Field(..., ge=1800, le=2100, description='Year the property was built')
    lot_size: NonNegativeFloat = Field(..., description='Lot size in square feet')
    distance_to_city_center: NonNegativeFloat = Field(..., description='Distance to city center in miles')
    school_rating: NonNegativeFloat = Field(..., ge=0, le=10, description='School rating score')

    @field_validator('bedrooms')
    def validate_bedrooms(cls, value: int) -> int:
        if value < 0:
            raise ValueError('bedrooms must be zero or positive')
        return value

class EstimateRequest(BaseModel):
    houses: list[HouseFeatures]

class EstimateResponse(BaseModel):
    predicted_price: float
    input: HouseFeatures

@app.get('/health')
async def health() -> dict[str, str]:
    return {'status': 'ok'}

@app.post('/estimate', response_model=list[EstimateResponse])
async def estimate(payload: EstimateRequest):
    async with httpx.AsyncClient(timeout=10.0) as client:
        try:
            response = await client.post(
                f'{MODEL_API_URL}/predict',
                json={'houses': [house.model_dump() for house in payload.houses]},
                headers={'Content-Type': 'application/json'},
            )
        except httpx.RequestError as exc:
            raise HTTPException(status_code=502, detail=f'Unable to connect to the model API at {MODEL_API_URL}: {exc}')

    if response.status_code != 200:
        raise HTTPException(
            status_code=502,
            detail=f'Model API returned status {response.status_code}: {response.text}',
        )

    try:
        model_data = response.json()
    except ValueError:
        raise HTTPException(status_code=502, detail='Model API returned invalid JSON')

    predictions = model_data.get('predictions')
    if not isinstance(predictions, list):
        raise HTTPException(status_code=502, detail='Model API response missing predictions list')

    if len(predictions) != len(payload.houses):
        raise HTTPException(status_code=502, detail='Prediction count does not match request count')

    result = [
        EstimateResponse(predicted_price=float(pred), input=house)
        for pred, house in zip(predictions, payload.houses)
    ]
    return result

@app.exception_handler(ValidationError)
async def validation_exception_handler(request: Any, exc: ValidationError):
    return JSONResponse(
        status_code=422,
        content={'detail': exc.errors()},
    )
