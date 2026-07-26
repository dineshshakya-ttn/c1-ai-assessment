# Test Strategy

## Test Scope

Focus on **status state machine** integration tests (mandatory). Light coverage of create validation.

## Unit Tests

Optional for pure transition helper if extracted. Keep thin.

## Component Tests

Not required for Core. Skip frontend component tests in v1 to stay simple.

## API / Integration Tests

Using pytest + FastAPI TestClient / httpx against a test SQLite DB:

- Each allowed transition succeeds
- Representative illegal transitions return 400
- Create ticket with missing fields fails

## Edge Case Tests

- Transition from Closed / Cancelled rejected
- Unknown ticket id → 404

## Tests Not Covered (and why)

- Full UI E2E (time / scope)
- Load / performance
- Auth (out of Core)
