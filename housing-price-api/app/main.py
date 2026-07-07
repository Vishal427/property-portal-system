from fastapi import FastAPI

from app.model import model_service
from app.schemas import PredictRequest, PredictResponse

app = FastAPI(title="Housing Price Prediction API")


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/model-info")
def model_info():
    return model_service.metadata


@app.post("/predict", response_model=PredictResponse)
def predict(req: PredictRequest):
    predictions = model_service.predict(req.houses)
    return {"predictions": predictions}
