# PR Description

## Summary

Core TTN Support ticket system: FastAPI + React + SQLite, with enforced status transitions, comments, filters, and CSV export. Built with Cursor in phased commits on `dev`.

## Features Implemented

- Create / list / filter / view / update tickets
- Status state machine (backend-enforced)
- Comments
- CSV export for self-created tickets
- Seeded users (“Acting as” — no login)
- Integration tests for valid/invalid transitions

## Technical Changes

- Backend: FastAPI, SQLAlchemy 2, Alembic, Pydantic validation
- Frontend: React 18 + Vite; `/api` proxy to backend
- Package management: uv (Python), npm (frontend)

## Database Changes

- Tables: `users`, `tickets`, `comments`
- Migration: `72d9d02d1b91_create_users_tickets_comments`
- Seed script for sample data

## Testing Done

- `uv run pytest tests/ -v` — 19 passed (see `test-results.md`)
- Manual UI + API smoke checks during Phase 4

## AI Usage Summary

Cursor used across planning, design, implementation, debugging, docs, and tests. Prompt history under `ai-prompts/`. See `tool-workflow.md` and `final-ai-usage-summary.md`.

## Screenshots / Demo Notes

Run API on `:8000` and UI on `:5173` (README). Swagger at `/docs`.

## Known Limitations

- No authentication (Core)
- No frontend automated tests
- Single SQLite file for local use

## Future Improvements

- Optional Stretch: auth, Docker, OpenAPI export file
- Richer validation error display in UI
