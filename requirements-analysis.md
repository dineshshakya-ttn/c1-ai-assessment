# Requirement Analysis

## Selected Project Option

Support Ticket Management System — **Core only**.

## My Understanding (in your own words)

Internal users need a small app to raise and track support tickets. A ticket has priority, assignee, status, and comments. Status may only move along allowed paths (for example Open → In Progress → Resolved → Closed). Invalid status jumps must be blocked by the API and shown clearly in the UI. Users are seeded; we do not build user management. Users can export tickets they created as CSV. Data must survive restarts.

## Functional Requirements

1. Create a ticket (title, description, priority, assignee, createdBy).
2. List tickets with at least one search or filter.
3. View ticket detail including comments.
4. Update title, description, priority, assignee.
5. Change status only via allowed transitions.
6. Add comments to a ticket.
7. Persist User, Ticket, Comment in SQLite.
8. Validate required fields on the backend.
9. Show meaningful errors in the UI.
10. Export self-created tickets (with details) as CSV.

## Non-Functional Requirements

- Runnable locally from README
- Readable, simple code (not production-hardened on first pass)
- No secrets in the repo
- Integration tests for the status state machine

## Assumptions

- “Current user” for create/export is chosen from seeded users in the UI (no login).
- Priorities: Low, Medium, High (simple enum).
- Statuses: Open, In Progress, Resolved, Closed, Cancelled.
- One SQLite file is enough for the assessment.

## Clarifications (questions for a product owner)

- Should Cancelled and Closed be terminal (no further transitions)? **Assumption: yes.**
- Can assignee be empty on create? **Assumption: assignee required.**
- Exact CSV columns? **Assumption: ticket fields + comment count or inline comment summary.**

## Edge Cases

- Invalid status transition
- Update of a Closed/Cancelled ticket’s status
- Missing required fields
- Unknown ticket id / assignee id
- Empty comment message
- Filter with no matches
