# ASR Academy Backend (FastAPI + SQLAlchemy + Alembic)

## Local Setup

```sh
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

## Endpoints
- `GET /health` — Health check
- `POST /api/v1/leads` — Save a parent/student inquiry lead
- `GET /api/v1/leads` — List captured leads (newest first)
