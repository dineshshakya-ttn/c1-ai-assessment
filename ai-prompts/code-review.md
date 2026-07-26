# AI Prompts — Code Review

## Session: Review Core for simplicity and state machine

### Prompt (summary)

Review the Core ticket app with focus on status rules, validation, and readability — not style nits. Flag anything overbuilt.

### AI response (summary)

Status rules are centralized and enforced on the status endpoint. PATCH does not change status. Frontend mirrors allowed next statuses for UX. Suggested keeping `main.py` flat for Core size.

### Accepted

- One place for transition rules (`constants.py`)
- Backend as source of truth for status

### Changed

- Earlier: removed unused reverse ORM relationships on User

### Rejected

- Splitting into many routers / service layers for this size
- Adding auth or Docker in Core
