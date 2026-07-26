# Session 02 — Database design (Phase 1)

**Source:** same Cursor chat  
**Tool:** Cursor Agent

## Prompt (summary)

Implement Phase 1: SQLAlchemy models, Alembic migration, seed data. Keep readable; don’t future-proof.

## AI response (summary)

Added User/Ticket/Comment models, `constants.py` state machine, Alembic under `database/migrations`, seed script. Verified migrate + seed.

## Accepted

- Sync SQLAlchemy + SQLite
- `can_transition` in one module

## Changed

- Removed unused reverse relationships after review (“readability counts”)

## Rejected

- Soft deletes, auth tables, lookup tables for status/priority
