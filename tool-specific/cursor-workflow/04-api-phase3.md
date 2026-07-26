# Session 04 — Backend API (Phase 3)

**Source:** same Cursor chat  
**Tool:** Cursor Agent

## Prompt (summary)

Implement FastAPI Core endpoints: tickets, status transitions, comments, filters, CSV export, users list. No auth.

## AI response (summary)

`main.py` + `schemas.py` + `deps.py`. Illegal transitions return 400. Smoke-tested with curl. Expanded `api-contract.md` + backend/frontend READMEs; live Swagger at `/docs`.

## Accepted

- Flat `main.py` for Core size
- CORS for Vite

## Changed

- List sort later set to `updated_at` desc

## Rejected

- JWT/auth, Docker, async SQLAlchemy, many routers
