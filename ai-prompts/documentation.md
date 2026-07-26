# AI Prompts — Documentation

## Session: API + onboarding docs (2026-07-26)

### Prompt (summary)

Add something like Swagger with sample request/response, and onboarding notes for frontend and backend so a new engineer can ramp up. Discuss whether both sides need it.

### AI response (summary)

- Backend already has live OpenAPI/Swagger at `/docs` (FastAPI) — no separate swagger.yaml required for Core
- Expanded `api-contract.md` with dummy JSON for each endpoint
- Added `src/backend/README.md` and `src/frontend/README.md` for onboarding
- Linked docs from root README; enriched FastAPI app description

### Accepted

- Dual approach: interactive `/docs` + written contract + short READMEs
- Frontend gets a README (screen map + future API map), not OpenAPI

### Rejected

- Checking in a large static `openapi.yaml` (duplicates live FastAPI schema)
- Auth / Docker docs (out of Core)
