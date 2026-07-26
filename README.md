# TTN Support — Ticket Management System

Small full-stack **support ticket** app for the AI practical assessment (**Core only**).

Built with **Cursor**, **FastAPI**, **React**, and **SQLite**. No login — pick a seeded user as “Acting as”.

---

## What you can do in the app

- Create, list, search/filter, and open tickets
- Update title, description, priority, assignee
- Change status only through allowed steps (state machine)
- Add comments
- Export your own tickets as CSV

---

## Stack

| Layer | Choice |
|-------|--------|
| Backend | FastAPI 0.139.2 + Uvicorn |
| ORM / migrations | SQLAlchemy 2.0.51 + Alembic 1.15.2 |
| Python packages | **uv** (Python 3.13) |
| Database | SQLite (`database/tickets.db`) |
| Frontend | React 18.3 + Vite 5.4 + TypeScript 5.7 |

---

## How to run

Use **two terminals**. Always start the **backend first**.

### 1) Backend (API)

From the project root:

```bash
cd ai-practical-assessment
uv sync
cp .env.example .env          # first time only
uv run alembic upgrade head
uv run python database/seed-data/seed.py
uv run uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

- API base: http://127.0.0.1:8000  
- Swagger (try endpoints): http://127.0.0.1:8000/docs  
- Health check: http://127.0.0.1:8000/health  

If port 8000 is busy, stop the other process or change the port and update the Vite proxy in `src/frontend/vite.config.ts`.

### 2) Frontend (UI)

```bash
cd ai-practical-assessment/src/frontend
npm install                   # first time only
npm run dev
```

- App: http://localhost:5173  
- The UI calls the API through the Vite proxy: `/api` → `http://127.0.0.1:8000`

---

## How to run tests

From the project root:

```bash
cd ai-practical-assessment
uv run pytest tests/ -v
```

- Uses an **in-memory** SQLite DB (does not change your local `tickets.db`)
- Current focus: **status state machine** (valid / invalid transitions)
- Latest run notes: [test-results.md](test-results.md)

### Where to add more tests

| Add here | For |
|----------|-----|
| [`tests/test_status_transitions.py`](tests/test_status_transitions.py) | More status / create / 404 cases |
| New file under [`tests/`](tests/) | New areas (filters, comments, CSV, PATCH) |
| Shared setup | [`tests/conftest.py`](tests/conftest.py) (TestClient + DB override) |

Ideas for next tests: list filters, update fields, add comment, CSV export, unknown user on create. See [test-strategy.md](test-strategy.md).

---

## Important files (map of the project)

### Backend

| File | What it is |
|------|------------|
| [`src/backend/main.py`](src/backend/main.py) | **All API routes** (tickets, status, comments, users, CSV) |
| [`src/backend/models.py`](src/backend/models.py) | **DB models** — User, Ticket, Comment |
| [`src/backend/schemas.py`](src/backend/schemas.py) | Request/response validation (Pydantic) |
| [`src/backend/constants.py`](src/backend/constants.py) | Priorities, statuses, **allowed status transitions** |
| [`src/backend/db.py`](src/backend/db.py) | Database engine and session |
| [`database/migrations/`](database/migrations/) | Alembic schema migrations |
| [`database/seed-data/seed.py`](database/seed-data/seed.py) | Sample users / tickets / comments |

### Frontend

| File | What it is |
|------|------------|
| [`src/frontend/src/App.tsx`](src/frontend/src/App.tsx) | **App shell** — loads data, switches list / create / detail, header layout |
| [`src/frontend/src/pages/TicketList.tsx`](src/frontend/src/pages/TicketList.tsx) | **Listing page** — table, filters, export, status-flow info |
| [`src/frontend/src/pages/TicketDetail.tsx`](src/frontend/src/pages/TicketDetail.tsx) | **Detail page** — edit fields, status, comments, dates |
| [`src/frontend/src/pages/TicketCreate.tsx`](src/frontend/src/pages/TicketCreate.tsx) | Create ticket form |
| [`src/frontend/src/api.ts`](src/frontend/src/api.ts) | API client (calls backend) |
| [`src/frontend/src/index.css`](src/frontend/src/index.css) | Shared styles / layout look |
| [`src/frontend/vite.config.ts`](src/frontend/vite.config.ts) | Dev server + `/api` proxy |

### Docs reviewers care about

| File | Purpose |
|------|---------|
| [api-contract.md](api-contract.md) | Endpoints + sample JSON |
| [data-model.md](data-model.md) | Entities and status rules |
| [requirements-analysis.md](requirements-analysis.md) | What we understood from the brief |
| [tool-workflow.md](tool-workflow.md) | How Cursor was used |
| [reflection.md](reflection.md) | Honest wrap-up |
| [pr-description.md](pr-description.md) | PR-style summary |
| [tool-specific/cursor-workflow/](tool-specific/cursor-workflow/) | Phase-by-phase AI session notes |

More onboarding: [src/backend/README.md](src/backend/README.md), [src/frontend/README.md](src/frontend/README.md).

---

## Assessment artifacts checklist

All required root files from the brief are present, including:

`candidate-info.md`, `tool-workflow.md`, `requirements-analysis.md`, `acceptance-criteria.md`, `implementation-plan.md`, `design-notes.md`, `api-contract.md`, `data-model.md`, `ui-flow.md`, `test-strategy.md`, `test-results.md`, `debugging-notes.md`, `code-review-notes.md`, `review-fixes.md`, `pr-description.md`, `reflection.md`, `final-ai-usage-summary.md`, `ai-prompts/*`, `database/*`, `src/*`, `tests/*`, `tool-specific/cursor-workflow/*`.

---

## Principles we followed

Start simple and readable. Small commits on `dev`. Capture AI prompts and decisions. Core only — no auth, Docker, or Stretch features unless you add them later on purpose.
