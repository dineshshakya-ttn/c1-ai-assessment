# Backend (FastAPI)

Onboarding notes for the TTN Support API.

## What this is

Python API for support tickets: list/create/update, status transitions, comments, CSV export. Users are **seeded only** (no login).

## Run locally

From the **project root** (`ai-practical-assessment/`):

```bash
uv sync
cp .env.example .env   # if needed
uv run alembic upgrade head
uv run python database/seed-data/seed.py
uv run uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

- Health: http://127.0.0.1:8000/health  
- **Interactive Swagger (OpenAPI):** http://127.0.0.1:8000/docs  
- ReDoc: http://127.0.0.1:8000/redoc  
- Raw OpenAPI JSON: http://127.0.0.1:8000/openapi.json  

Use `/docs` to try endpoints with sample bodies. Written examples also live in [api-contract.md](../../api-contract.md).

## Layout

| File | Role |
|------|------|
| `main.py` | Routes + CORS |
| `schemas.py` | Request/response validation (Pydantic) |
| `models.py` | SQLAlchemy tables |
| `constants.py` | Priorities, statuses, allowed transitions |
| `db.py` | Engine + session |
| `deps.py` | `get_db` dependency |

## Status rules (important)

Only these transitions are allowed (enforced in `POST /tickets/{id}/status`):

- Open → In Progress | Cancelled  
- In Progress → Resolved | Cancelled  
- Resolved → Closed  

Illegal transitions return **400** with `{ "detail": "..." }`.

## Related docs

- [api-contract.md](../../api-contract.md) — endpoints + sample JSON  
- [data-model.md](../../data-model.md) — entities  
- [database/setup-notes.md](../../database/setup-notes.md) — migrate / seed  
