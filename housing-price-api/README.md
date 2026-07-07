# Housing Price Prediction API

A small FastAPI service for predicting house prices with a trained regression model.

## Features
- `GET /health`
- `GET /model-info`
- `POST /predict`

## Run locally

```bash
pip install -r requirements.txt
python app/train.py
uvicorn app.main:app --reload
```

Open http://localhost:8000/docs for Swagger UI.

## Example requests

### Health
```bash
curl http://localhost:8000/health
```

### Model info
```bash
curl http://localhost:8000/model-info
```

### Predict
```bash
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{"houses":[{"area":1800,"bedrooms":3,"bathrooms":2,"stories":2,"location_score":8.4}]}'
```
