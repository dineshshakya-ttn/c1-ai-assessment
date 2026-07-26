# Debugging Notes

## Issue 1

### Problem

During Phase 4 smoke setup, starting a second Uvicorn on port 8000 failed with “address already in use”.

### How I Investigated

Checked the terminal log: bind error on `127.0.0.1:8000`. Confirmed an earlier API process was still holding the port.

### How AI Helped

Suggested either stopping the existing process or using another port / updating the Vite proxy.

### What I Validated

`curl http://127.0.0.1:8000/health` still responded from the existing process — so the app was fine; only the duplicate start failed.

### Final Fix

Stopped the extra start attempt. Documented “one API on 8000” in the README run steps.

## Issue 2

### Problem

Phase 5 test collection failed: `ModuleNotFoundError: No module named 'tests'` when importing a helper from `tests.conftest`.

### How I Investigated

Pytest collected `test_status_transitions.py` but the package import `tests.conftest` was not on `sys.path` as a package.

### How AI Helped

Moved `create_open_ticket` into the test module itself so fixtures stay in `conftest.py` without a package import.

### What I Validated

`uv run pytest tests/ -v` → 19 passed.

### Final Fix

Keep helpers local to the test file; rely on pytest auto-loading `conftest.py` fixtures only.
