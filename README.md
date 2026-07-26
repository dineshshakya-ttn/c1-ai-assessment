# Support Ticket Management System

AI practical assessment — **Core only**. Built with Cursor, FastAPI, React, SQLite.

## Stack (pinned)

| Layer | Version |
|-------|---------|
| Python | 3.13 (via uv) |
| Package manager | uv |
| FastAPI | 0.139.2 |
| Uvicorn | 0.34.3 |
| SQLAlchemy | 2.0.51 |
| Alembic | 1.15.2 |
| React / React DOM | 18.3.1 |
| Vite | 5.4.14 |
| TypeScript | 5.7.3 |
| Database | SQLite |

## Project layout

See repository root for assessment artifacts (`requirements-analysis.md`, `tool-workflow.md`, etc.). Application code lives under `src/backend` and `src/frontend`. Database scripts under `database/`.

## Setup (so far)

### Backend / database

```bash
cd ai-practical-assessment
uv sync
cp .env.example .env
uv run alembic upgrade head
uv run python database/seed-data/seed.py
uv run uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

API docs: http://127.0.0.1:8000/docs  
See [api-contract.md](api-contract.md) and [database/setup-notes.md](database/setup-notes.md).

Frontend wiring to this API is Phase 4.

### Frontend

```bash
# Terminal 1 — API
cd ai-practical-assessment
uv run uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000

# Terminal 2 — UI
cd src/frontend
npm install
npm run dev
```

Open http://localhost:5173 — UI talks to the API through the Vite `/api` proxy.

API docs: http://127.0.0.1:8000/docs

### Tests

```bash
cd ai-practical-assessment
uv run pytest tests/ -v
```

See [test-results.md](test-results.md).

## Build phases

1. **Phase 0** — Scaffold + planning docs
2. **Phase 1** — Database design, models, migration, seed
3. **Phase 2** — Frontend UI with mock data
4. **Phase 3** — Backend APIs + status state machine
5. **Phase 4** — Frontend ↔ backend integration
6. **Phase 5** — Integration tests + closing artifacts (current)

## Documentation for engineers

| Doc | Purpose |
|-----|---------|
| http://127.0.0.1:8000/docs | Live Swagger UI (try requests) |
| [api-contract.md](api-contract.md) | Written samples for every endpoint |
| [src/backend/README.md](src/backend/README.md) | Backend onboarding |
| [src/frontend/README.md](src/frontend/README.md) | Frontend onboarding |
