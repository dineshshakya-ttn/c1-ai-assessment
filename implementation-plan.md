# Implementation Plan

## Overview

Build Core only in six phases with 1–2 git commits each. Start simple; refine when needed.

## Task Breakdown

| Phase | Work | Commits |
|-------|------|---------|
| 0 | Repo scaffold, pinned deps (uv), planning docs, frontend stub | 1–2 |
| 1 | Data model, SQLAlchemy models, Alembic migration, seed | 1–2 |
| 2 | React UI screens (mock/placeholder data OK) | 1–2 |
| 3 | FastAPI routes, validation, state machine, CSV, filter | 1–2 |
| 4 | Wire UI to API, errors, README run steps | 1–2 |
| 5 | State-machine tests + closing artifacts | 1–2 |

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
