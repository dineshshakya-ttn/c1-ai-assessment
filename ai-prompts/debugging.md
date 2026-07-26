# AI Prompts — Debugging

## Session: Port already in use (Phase 4)

### Prompt (summary)

API start failed when binding to port 8000.

### AI response (summary)

Likely another Uvicorn already running. Check health on 8000; stop the duplicate process or use another port and update the Vite proxy.

### Accepted

Keep one API process on 8000; document in README.

### Changed

None in code.

### Rejected

Treating it as an application bug.

## Session: Pytest import error (Phase 5)

### Prompt (summary)

`ModuleNotFoundError: No module named 'tests'` when importing a helper from `tests.conftest`.

### AI response (summary)

Put the helper in the test file; let pytest load fixtures from `conftest.py` automatically.

### Accepted

Inlined `create_open_ticket` in `test_status_transitions.py`.

### Validated

`uv run pytest tests/ -v` → 19 passed.
