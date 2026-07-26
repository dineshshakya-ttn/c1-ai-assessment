# Design Notes

## Architecture Overview (frontend, backend, database)

```
React (Vite)  →  FastAPI  →  SQLAlchemy  →  SQLite
```

Simple three-layer layout. No auth layer in Core.

## Frontend Design

- List, create, and detail screens (real API in Phase 4)
- User select (seeded users) for “Acting as” / createdBy
- Status dropdown shows current + allowed next statuses only
- Branding: TTN Support (light theme)

## Backend Design

- FastAPI app in `src/backend/main.py`
- Pydantic schemas in `schemas.py`
- Status transitions enforced in `POST /tickets/{id}/status` via `can_transition`
- Sync SQLAlchemy sessions (SQLite)
- CORS enabled for local Vite (`localhost:5173`) for Phase 4

## Database Design

SQLite + SQLAlchemy 2.0 models (`users`, `tickets`, `comments`). Alembic migration creates the schema. Status rules live in `src/backend/constants.py`. Details: [data-model.md](data-model.md), [database/setup-notes.md](database/setup-notes.md).

## Validation Strategy

- Required strings non-empty
- Priority and status from allowed enums
- Assignee / createdBy must exist in users
- Status changes only via transition endpoint

## Error Handling Strategy

- Consistent JSON error body (`detail` message)
- HTTP 400 for validation / illegal transitions
- HTTP 404 for missing ticket
- UI displays `detail` to the user

## Testing Strategy Link

See [test-strategy.md](test-strategy.md).
