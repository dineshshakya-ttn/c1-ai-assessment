# Reflection

## What I Built

TTN Support — a Core support ticket app: React UI + FastAPI + SQLite. Users (seeded) can create, list, filter, update, comment, change status through a strict state machine, and export their tickets as CSV.

## How I Used AI (across the lifecycle)

Worked in phases with Cursor: planning docs → database → UI → API → integration → tests. Captured prompts/responses under `ai-prompts/`. Preferred small commits and readable code over production polish.

## What AI Helped With Most

Scaffolding boilerplate, Alembic wiring, FastAPI routes, and turning the assessment checklist into a concrete phased plan.

## What AI Got Wrong

Occasionally overbuilt (extra relationships, future-proof patterns). I trimmed those for readability. Also suggested package imports for tests that broke collection until simplified.

## How I Validated AI Output

Read diffs, ran migrate/seed, hit API with curl, ran the UI against the API, and ran `pytest` for status transitions.

## What I Would Improve Next

- Stronger error mapping for 422 validation details in the UI
- A few more API tests (filter/export)
- Export selected Cursor chats into `tool-specific/cursor-workflow/` for submission packaging

## Reusable Workflow (prompts, rules, specs, templates)

Phase-scoped prompts, pinned stable versions, `api-contract.md` + `/docs`, and keeping status rules in one shared constants module.
