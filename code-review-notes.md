# Code Review Notes

## AI-Assisted Review Summary

Asked Cursor to review Core for correctness of the status state machine, validation, and simplicity (not style nits).

## My Review Observations

- Status rules live in one place (`constants.py`) and are enforced on `POST /tickets/{id}/status` — good for the assessment signature area
- Field updates (`PATCH`) correctly do not change status
- Frontend mirrors allowed next statuses for UX, but backend remains the source of truth
- Models kept one-directional relationships — readable for Core
- No auth (intentional)

## Changes Made After Review

- Earlier: simplified model relationships (removed unused reverse collections)
- Phase 5: added mandatory state-machine integration tests

## Suggestions Rejected (and why)

- Splitting `main.py` into many routers — unnecessary for this Core size
- Async SQLAlchemy — sync + SQLite is clearer here
- Auth / Docker / Swagger packaging as Stretch — out of Core scope
