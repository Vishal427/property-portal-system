# Property Portal System

A polyglot monorepo containing a housing-price ML model API and a unified
Next.js portal that hosts two independent applications (Python and Java
backends), both consuming the model.

## Architecture

```
                         ┌─────────────────────────┐
                         │   Next.js Portal (3000) │
                         │   App Router, Tailwind  │
                         └───────────┬─────────────┘
                                     │
                 ┌───────────────────┴───────────────────┐
                 │                                        │
     ┌───────────▼────────────┐              ┌───────────▼─────────────┐
     │  estimator-service     │              │   market-service          │
     │  (FastAPI, Python)     │              │   (Spring Boot, Java 21)  │
     │  Port: 8001            │              │   Port: 8002              │
     │  Property Value        │              │   Property Market          │
     │  Estimator backend     │              │   Analysis backend         │
     └───────────┬────────────┘              └───────────┬─────────────┘
                 │                                        │
                 └───────────────────┬────────────────────┘
                                     │
                         ┌───────────▼─────────────┐
                         │  housing-price-api       │
                         │  (FastAPI + scikit-learn)│
                         │  Port: 8000              │
                         │  /predict /model-info    │
                         │  /health                 │
                         └──────────────────────────┘
```

## Repository Structure

```
property-portal-system/
├── docker-compose.yml       # orchestrates all four services
├── README.md
├── housing-price-api/       # Task 1: regression model API
├── estimator-service/       # Task 2, App 1: Python backend
├── market-service/          # Task 2, App 2: Java/Spring Boot backend
└── portal/                  # Task 2: Next.js unified frontend
```

## Ports

| Service             | Tech                  | Port |
|----------------------|-----------------------|------|
| housing-price-api     | FastAPI + scikit-learn | 8000 |
| estimator-service      | FastAPI                | 8001 |
| market-service         | Spring Boot (Java 21)  | 8002 |
| portal                 | Next.js (App Router)   | 3000 |

## Quick Start

Requires Docker and Docker Compose.

```bash
git clone <this-repo-url>
cd property-portal-system
docker compose up --build
```

Once running:

- Portal: http://localhost:3000
- Housing Price API (Swagger/OpenAPI): http://localhost:8000/docs
- Estimator service (Swagger/OpenAPI): http://localhost:8001/docs
- Market service (Spring Boot Actuator / API): http://localhost:8002

Stop everything with:

```bash
docker compose down
```

## Task Mapping

| Task | Folder | Description |
|------|--------|-------------|
| Task 1 | `housing-price-api/` | Regression model API — `/predict`, `/model-info`, `/health`, served via FastAPI, documented with Swagger/OpenAPI |
| Task 2, App 1 | `estimator-service/` + `portal/app/property-estimator` | Property Value Estimator — Python backend + Next.js frontend |
| Task 2, App 2 | `market-service/` + `portal/app/market-analysis` | Property Market Analysis — Java/Spring Boot backend + Next.js frontend |

## Development (running services individually, without Docker)

Each service folder contains its own README with local dev instructions
(virtualenv / Maven setup, env vars, etc.), useful when iterating on a single
service without rebuilding the whole stack.