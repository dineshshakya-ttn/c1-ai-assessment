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

Phase 2: screens first built with mock data.  
Phase 4: same screens talk to FastAPI via `api.ts` and Vite `/api` proxy.  
Branding: **TTN Support**. Status flow via info icon → modal on the list page.  
Detail: fields on the left; created by / created / updated on the right; Status dropdown under Assignee.

