# Acceptance Criteria

## Core

- [x] User can create a ticket via the UI
- [x] User can view all tickets from the database
- [x] User can open a ticket detail view
- [x] User can update ticket fields and reassign
- [x] User can add comments
- [x] Status changes only through valid transitions; invalid ones are rejected
- [x] Data remains available after restart
- [x] Backend validation prevents invalid records
- [x] No secrets committed to the repo
- [x] User can export all self-generated tickets with details as CSV
- [x] At least one search or filter works
- [x] State-machine integration tests pass

## Validation

- [x] Required fields rejected with clear API errors
- [x] Invalid foreign keys (user/ticket) rejected

## Error Handling

- [x] UI shows API error messages for failed create/update/status/comment
- [x] Empty list / not-found handled without crashing

## Testing

- [x] Valid transitions succeed in integration tests
- [x] Invalid transitions are rejected in integration tests

## Documentation

- [x] README setup works on a clean machine
- [x] Planning, prompt history, reflection, and PR artifacts present
