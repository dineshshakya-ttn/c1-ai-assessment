# Database Setup Notes

## Choice

SQLite file database for local Core assessment (simple, no server process).

ORM: **SQLAlchemy 2.0.51**  
Migrations: **Alembic 1.15.2**

## Environment

```bash
cp .env.example .env
```

`.env.example`:

```
DATABASE_URL=sqlite:///./database/tickets.db
```

Relative SQLite paths are resolved from the project root in `src/backend/db.py`.

## Migrate

From project root:

```bash
uv sync
uv run alembic upgrade head
```

Migration scripts live under `database/migrations/versions/`.

## Seed

```bash
uv run python database/seed-data/seed.py
```

Idempotent: if users already exist, seeding is skipped.

Sample data:

- Users: Alice (agent), Bob (agent), Cara (admin)
- Tickets in Open, In Progress, Resolved, Cancelled
- A few comments linked to tickets

## Reset local DB (optional)

```bash
rm -f database/tickets.db
uv run alembic upgrade head
uv run python database/seed-data/seed.py
```

Do not commit `*.db` files (gitignored).
