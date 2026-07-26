# Frontend (React + Vite)

Onboarding notes for the TTN Support UI.

## What this is

Internal helpdesk UI: ticket list, create, detail (edit fields, status, comments), filters, CSV export.  
**No login** — pick an “Acting as” user from the seeded list.

## Run locally

```bash
# API must be running first (port 8000)
cd src/frontend
npm install
npm run dev
```

Open http://localhost:5173  
Vite proxies `/api/*` → `http://127.0.0.1:8000/*` (see `vite.config.ts`).

## Data layer

| File | Role |
|------|------|
| `api.ts` | fetch helpers + snake_case ↔ camelCase mapping |
| `App.tsx` | Loads users/tickets from API; wires create/update/status/comment/export |

## Screens

| View | File |
|------|------|
| List | `pages/TicketList.tsx` |
| Create | `pages/TicketCreate.tsx` |
| Detail | `pages/TicketDetail.tsx` |

## API map

| UI action | API |
|-----------|-----|
| Load users | `GET /users` |
| List / filter | `GET /tickets?status=&priority=&q=` |
| Create | `POST /tickets` |
| Open detail | `GET /tickets/{id}` |
| Save fields | `PATCH /tickets/{id}` |
| Change status | `POST /tickets/{id}/status` |
| Add comment | `POST /tickets/{id}/comments` |
| Export CSV | `GET /tickets/export/csv?created_by=` |

Full samples: [api-contract.md](../../api-contract.md)  
Live try-out: http://127.0.0.1:8000/docs  

## Related docs

- [ui-flow.md](../../ui-flow.md)  
- [backend README](../backend/README.md)  
