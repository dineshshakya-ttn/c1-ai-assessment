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

## Setup (Phase 0 scaffold)

Full run instructions will land after Phase 4. For now:

### Backend

```bash
cd ai-practical-assessment
uv sync
cp .env.example .env
```

API and migrations are added in later phases.

### Frontend

```bash
cd src/frontend
npm install
npm run dev
```

Placeholder UI only until Phase 2.

## Build phases

1. **Phase 0** — Scaffold + planning docs (current)
2. **Phase 1** — Database design, models, migration, seed
3. **Phase 2** — Frontend UI (simple, mock data OK)
4. **Phase 3** — Backend APIs + status state machine
5. **Phase 4** — Frontend ↔ backend integration
6. **Phase 5** — Integration tests + closing artifacts

## Principles

Start simple and readable. Multiple small commits. Capture AI prompts and responses as we go. No Stretch features in v1 (no auth, Docker, Swagger, user CRUD).
