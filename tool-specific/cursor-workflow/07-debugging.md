# Session 07 — Debugging

**Source:** same Cursor chat  
**Tool:** Cursor Agent

## Prompt / situation

Port 8000 already in use when starting a second Uvicorn; pytest import error for `tests.conftest`.

## AI response (summary)

Explained address-in-use vs app bug; fixed test helper import by inlining.

## Accepted

- Document single API process on 8000
- Keep fixtures in `conftest.py`, helpers in test module

## Validated

- `uv run pytest tests/ -v` → 19 passed  
- Health check against existing process on 8000
