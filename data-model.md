# Data Model

## Entities

### User (seeded only)

| Field | Type | Notes |
|-------|------|--------|
| id | integer PK | |
| name | string | |
| email | string | unique |
| role | string | e.g. agent, admin |

### Ticket

| Field | Type | Notes |
|-------|------|--------|
| id | integer PK | |
| title | string | required |
| description | string | required |
| priority | string | Low / Medium / High |
| status | string | see state machine |
| assigned_to | FK → User | required |
| created_by | FK → User | required |
| created_at | datetime | |
| updated_at | datetime | |

### Comment

| Field | Type | Notes |
|-------|------|--------|
| id | integer PK | |
| ticket_id | FK → Ticket | |
| message | string | required |
| created_by | FK → User | |
| created_at | datetime | |

## Status state machine

Allowed transitions:

- Open → In Progress
- Open → Cancelled
- In Progress → Resolved
- In Progress → Cancelled
- Resolved → Closed

All other transitions are invalid.

## Notes

Schema and seed implemented in Phase 1. This file is the design source of truth until then.
