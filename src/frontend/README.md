# Frontend (React + Vite)

Onboarding notes for the TTN Support UI.

## What this is

Internal helpdesk UI: ticket list, create, detail (edit fields, status, comments), filters, CSV export.  
**No login** — pick an “Acting as” user from the seeded list.

## Run locally

```bash
cd src/frontend
npm install
npm run dev
```

Open http://localhost:5173

For real data (Phase 4), also run the API on port 8000 (see [backend README](../backend/README.md)).

## Current vs next

| Phase | Data source |
|-------|-------------|
| **Phase 2 (now)** | In-memory mock data (`mockData.ts`) |
| **Phase 4** | FastAPI on `127.0.0.1:8000` (Vite can proxy `/api`) |

Screens stay the same; only the data layer changes.

## Screens

| View | File | What it does |
|------|------|----------------|
| List | `pages/TicketList.tsx` | Search, filters, open ticket, export CSV, status-flow info modal |
| Create | `pages/TicketCreate.tsx` | New ticket form |
| Detail | `pages/TicketDetail.tsx` | Edit fields, status dropdown, comments; meta dates on the right |

App shell + view switching: `App.tsx`  
Brand: `BrandLogo.tsx` (TTN Support)

## Key helpers

| File | Role |
|------|------|
| `types.ts` | Ticket / User / Comment types |
| `constants.ts` | Priorities + allowed next statuses (UI mirror of backend rules) |
| `format.ts` | Date/time display |
| `csv.ts` | Client-side CSV download (mock); Phase 4 may call API export instead |
| `mockData.ts` | Sample users/tickets/comments |

## API map (for Phase 4)

When wiring the backend, map roughly as:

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
- [api-contract.md](../../api-contract.md)  
