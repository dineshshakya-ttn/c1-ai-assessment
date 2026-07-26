# AI Prompts — Planning

## Session: Phase 0 — assessment understanding and scaffold (2026-07-26)

### Prompt (summary)

Use the assessment brief for a Core-only Support Ticket System. Plan phased work (DB → UI → API → integration → tests), multiple commits, capture prompts/responses. Stack: FastAPI + React + uv + SQLAlchemy/SQLite. Prefer stable versions over latest. Start Phase 0 scaffold.

### AI response (summary)

- Confirmed business context, completeness criteria, and required repo artifacts
- Locked stack pins: FastAPI 0.139.2, SQLAlchemy 2.0.51, Alembic 1.15.2, React 18.3.1, Vite 5.4.14, TypeScript 5.7.3, Python 3.13 via uv
- Checked local tools (uv, Python 3.13, Node 26, git) — all sufficient
- Created repo scaffold, planning markdown, frontend stub, `uv sync`

### Accepted

- Phased commit strategy
- Stable version pins
- Simple readable Core; no Stretch in v1
- Artifact stubs with clear purpose

### Changed

- Used uv for all Python deps and lockfile
- `requires-python = ">=3.11,<3.14"` with `.python-version` 3.13

### Rejected

- React 19 / Vite 8 / TypeScript 6 (newer than needed)
- FastAPI 0.140.0 (brand-new; preferred 0.139.2)
- SQLAlchemy 2.1 beta
- Production-grade structure on first pass
