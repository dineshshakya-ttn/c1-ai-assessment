# Database Setup Notes

## Choice

SQLite file database for local Core assessment (simple, no server).

## Environment

Copy `.env.example` to `.env`:

```
DATABASE_URL=sqlite:///./database/tickets.db
```

## Migrations

Alembic migrations will live under `database/migrations` (Phase 1).

Typical commands (after Phase 1):

```bash
uv run alembic upgrade head
uv run python database/seed-data/seed.py
```

## Seed data

Sample users, tickets, and comments covering multiple statuses — added in Phase 1.

## Local run

Documented in the root README once Phase 4 is complete.
