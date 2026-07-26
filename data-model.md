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
| created_at | datetime | server default |
| updated_at | datetime | server default / on update |

### Comment

| Field | Type | Notes |
|-------|------|--------|
| id | integer PK | |
| ticket_id | FK → Ticket | |
| message | string | required |
| created_by | FK → User | |
| created_at | datetime | server default |

## Status state machine

Implemented in `src/backend/constants.py` (`ALLOWED_TRANSITIONS` / `can_transition`).

Allowed transitions:

- Open → In Progress
- Open → Cancelled
- In Progress → Resolved
- In Progress → Cancelled
- Resolved → Closed

Closed and Cancelled are terminal (no further transitions).

## Implementation (Phase 1)

| Piece | Location |
|-------|----------|
| Models | `src/backend/models.py` |
| Engine / session | `src/backend/db.py` |
| Status helpers | `src/backend/constants.py` |
| Migration | `database/migrations/versions/72d9d02d1b91_create_users_tickets_comments.py` |
| Seed | `database/seed-data/seed.py` |

Seed creates 3 users, 4 tickets (Open / In Progress / Resolved / Cancelled), and 3 comments.
