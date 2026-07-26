# Implementation Plan

## Overview

Build Core only in six phases with 1–2 git commits each. Start simple; refine when needed.

**Status:** All six phases completed on branch `dev`.

## Task Breakdown

| Phase | Work | Status |
|-------|------|--------|
| 0 | Repo scaffold, pinned deps (uv), planning docs, frontend stub | Done |
| 1 | Data model, SQLAlchemy models, Alembic migration, seed | Done |
| 2 | React UI screens (then branding polish) | Done |
| 3 | FastAPI routes, validation, state machine, CSV, filter | Done |
| 4 | Wire UI to API, errors, README run steps | Done |
| 5 | State-machine tests + closing artifacts | Done |

## Milestones

1. Planning readable and accepted
2. DB migrates and seeds
3. UI navigable
4. API enforces state machine
5. End-to-end happy path works locally
6. Tests green; submission artifacts filled

## AI Usage Plan

- Phase-scoped prompts; record prompt + response summary in `ai-prompts/`
- Export selected Cursor sessions under `tool-specific/cursor-workflow/`
- Prefer “simple and clear” over clever patterns

## Risks

| Risk | Mitigation |
|------|------------|
| Overbuilding early | Stick to Core checklist; no Stretch |
| Skipping artifacts | Update docs in the same phase as code |
| Weak Git history | Small phase commits only |
| State machine bugs | Dedicated transition helper + tests in Phase 5 |

## Mitigation

Keep phases ordered: database → UI → API → integration → tests. Do not expand scope without updating this plan.
