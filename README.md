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
```

See [database/setup-notes.md](database/setup-notes.md).

API routes are added in Phase 3.

### Frontend

```bash
cd src/frontend
npm install
npm run dev
```

Open http://localhost:5173 — Phase 2 UI uses mock data (list / create / detail / filter / CSV export).

API wiring comes in Phase 4.

## Build phases

1. **Phase 0** — Scaffold + planning docs
2. **Phase 1** — Database design, models, migration, seed
3. **Phase 2** — Frontend UI with mock data (current)
4. **Phase 3** — Backend APIs + status state machine
5. **Phase 4** — Frontend ↔ backend integration
6. **Phase 5** — Integration tests + closing artifacts

## Principles

Start simple and readable. Multiple small commits. Capture AI prompts and responses as we go. No Stretch features in v1 (no auth, Docker, Swagger, user CRUD).
