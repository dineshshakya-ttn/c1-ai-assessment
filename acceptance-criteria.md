# Acceptance Criteria

## Core

- [ ] User can create a ticket via the UI
- [ ] User can view all tickets from the database
- [ ] User can open a ticket detail view
- [ ] User can update ticket fields and reassign
- [ ] User can add comments
- [ ] Status changes only through valid transitions; invalid ones are rejected
- [ ] Data remains available after restart
- [ ] Backend validation prevents invalid records
- [ ] No secrets committed to the repo
- [ ] User can export all self-generated tickets with details as CSV
- [ ] At least one search or filter works
- [ ] State-machine integration tests pass

## Validation

- [ ] Required fields rejected with clear API errors
- [ ] Invalid foreign keys (user/ticket) rejected

## Error Handling

- [ ] UI shows API error messages for failed create/update/status/comment
- [ ] Empty list / not-found handled without crashing

## Testing

- [ ] Valid transitions succeed in integration tests
- [ ] Invalid transitions are rejected in integration tests

## Documentation

- [ ] README setup works on a clean machine
- [ ] Planning, prompt history, reflection, and PR artifacts present
