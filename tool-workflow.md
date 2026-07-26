# Tool Workflow

## 1. Primary AI tool used

Cursor (Agent / chat / inline edits) for planning, design, code generation, tests, debugging, and review.

## 2. How I provide project context to the tool

- Assessment brief and Core acceptance criteria kept in repo markdown
- Point Cursor at specific files (`@path`) and the plan
- Pin stack versions in README / `pyproject.toml` / `package.json` so suggestions stay consistent
- Prefer small, phase-scoped prompts over “build everything”

## 3. How I use AI for requirement analysis

Turn the brief into `requirements-analysis.md` and `acceptance-criteria.md` in my own words. Ask for edge cases and clarifications, then keep or reject suggestions.

## 4. How I use AI for planning and design

Phased plan: database → UI → APIs → integration → tests. Design notes stay short; state machine rules are explicit.

## 5. How I use AI for code generation

Generate one phase at a time. Prefer readable, minimal structure over production abstractions.

## 6. How I validate AI-generated code

Read diffs, run the app locally, run tests when they exist, reject unclear or overbuilt code.

## 7. How I use AI for testing

Ask for state-machine integration tests that prove valid and invalid transitions (Phase 5).

## 8. How I use AI for debugging

Describe symptoms + relevant file; verify the fix myself; note real issues in `debugging-notes.md`.

## 9. How I use AI for code review

Ask for a review focused on correctness of the state machine, validation, and simplicity — not style nits alone.

## 10. What information I avoid sharing unnecessarily with AI tools

Secrets, `.env` values, private keys, unrelated personal data, production credentials.

## 11. How I would reuse this workflow in a real project

Same phase order, pinned deps, artifact trail for decisions, prompt history for non-trivial work, small commits that tell a story.
