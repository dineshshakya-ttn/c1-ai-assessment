# Design Notes

## Architecture Overview (frontend, backend, database)

```
React (Vite)  →  FastAPI  →  SQLAlchemy  →  SQLite
```

Simple three-layer layout. No auth layer in Core.

## Frontend Design

- List page: tickets + filter controls + create entry + CSV export
- Detail page: fields, status actions (only valid next steps), comments
- User select (seeded users) for “acting as” / createdBy
- Placeholder UI in Phase 0–2; real API in Phase 4

## Backend Design

- FastAPI routers for tickets and comments
- Shared status-transition function (single place for rules)
- Pydantic schemas for request/response validation
- Sync SQLAlchemy sessions (keep it simple for SQLite)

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
