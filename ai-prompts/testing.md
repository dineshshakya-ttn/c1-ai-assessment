# AI Prompts — Testing

## Session: Phase 5 — state machine tests (2026-07-26)

### Prompt (summary)

Add mandatory integration tests proving valid status transitions succeed and invalid ones are rejected. Keep simple. Fill closing artifacts afterward.

### AI response (summary)

- `tests/conftest.py` with in-memory SQLite + TestClient override
- Parametrized valid/invalid transition tests, blank-title create, 404 ticket
- First run failed on `from tests.conftest import …` — fixed by inlining helper
- 19 passed; recorded in `test-results.md`

### Accepted

- pytest + FastAPI TestClient
- In-memory DB per test session fixture

### Rejected

- Frontend E2E in this phase
- Large service-layer mocks
