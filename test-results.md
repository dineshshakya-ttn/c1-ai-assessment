# Test Results

Date: 2026-07-26  
Command: `uv run pytest tests/ -v`  
Environment: Python 3.13.5, pytest 8.3.5, in-memory SQLite via TestClient

## Summary

**19 passed**, 0 failed

## What was covered

| Area | Result |
|------|--------|
| `can_transition` helper | Pass |
| All 5 valid status transitions | Pass |
| Representative illegal transitions (10 cases) | Pass (HTTP 400) |
| Allowed-pairs sanity check | Pass |
| Create ticket with blank title | Pass (HTTP 422) |
| Unknown ticket status change | Pass (HTTP 404) |

## Notes

- Tests use a fresh in-memory DB per fixture (does not touch `database/tickets.db`)
- One Starlette/httpx deprecation warning from FastAPI TestClient — ignored for Core
