# Session 05 — FE ↔ BE integration (Phase 4)

**Source:** same Cursor chat  
**Tool:** Cursor Agent

## Prompt (summary)

Wire React UI to FastAPI; replace mock data; keep screens.

## AI response (summary)

Added `api.ts`, Vite `/api` proxy rewrite, App loads from API. Removed `mockData.ts` / client CSV helper. Export uses backend CSV endpoint.

## Accepted

- Simple fetch wrapper (no React Query)
- Proxy instead of hardcoding host

## Changed

- Split load users vs load tickets effects after review of loading behavior

## Rejected

- Keeping a mock fallback mode
