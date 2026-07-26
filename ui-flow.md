# UI Flow

## Screens

1. **Ticket list** — table/list of tickets, filter controls, link to create, export CSV
2. **Create ticket** — form (title, description, priority, assignee, acting user)
3. **Ticket detail** — fields editable, status buttons for valid next states only, comment list + add comment

## User paths

```
List → Create → back to List
List → Detail → edit fields → save
Detail → change status (valid only)
Detail → add comment
List → filter → see subset
List → export CSV (as selected user)
```

## Acting user

No login. A dropdown of seeded users sets `created_by` / export identity.

## Phase notes

Phase 2: screens work with **in-memory mock data** (same sample users/tickets as seed).
No router library — simple `list | create | detail` view state in `App.tsx`.
Branding: **TTN Support**. Status flow shown via info icon → modal on the list page.
Detail: fields on the left; created by / created / updated on the right; Status dropdown under Assignee.

Phase 4: replace mock state with API calls; keep the same screens.

