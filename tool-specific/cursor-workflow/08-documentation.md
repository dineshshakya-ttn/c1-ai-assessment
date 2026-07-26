# Session 08 — Documentation / onboarding

**Source:** same Cursor chat  
**Tool:** Cursor Agent

## Prompt (summary)

Add Swagger-like docs and onboarding for FE/BE so a new engineer can ramp up.

## AI response (summary)

Use live FastAPI `/docs` as Swagger; expand `api-contract.md` with sample JSON; add `src/backend/README.md` and `src/frontend/README.md`.

## Accepted

- Dual approach: interactive `/docs` + written contract + short READMEs

## Rejected

- Checking in a large static `openapi.yaml` for Core (duplicates live schema)
