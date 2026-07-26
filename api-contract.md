# API Contract

Base URL (local): `http://127.0.0.1:8000`  
Vite may proxy `/api` in Phase 4; Phase 3 routes are unprefixed.

Error shape: `{ "detail": "message" }` (FastAPI default). Validation errors use the standard 422 body.

## Endpoint: Health

- Method: `GET`
- Path: `/health`
- Response: `{ "status": "ok" }`

## Endpoint: List users

- Method: `GET`
- Path: `/users`
- Purpose: Seeded users for UI selects
- Response: `UserOut[]`

## Endpoint: List tickets

- Method: `GET`
- Path: `/tickets`
- Query: `status`, `priority`, `assigned_to`, `q` (title search)
- Response: `TicketOut[]`

## Endpoint: Create ticket

- Method: `POST`
- Path: `/tickets`
- Request: `{ title, description, priority, assigned_to, created_by }`
- Notes: status always starts as `Open`
- Errors: 404 unknown user; 422 validation

## Endpoint: Get ticket

- Method: `GET`
- Path: `/tickets/{id}`
- Response: ticket + `comments[]`
- Errors: 404

## Endpoint: Update ticket fields

- Method: `PATCH`
- Path: `/tickets/{id}`
- Request (any subset): `{ title, description, priority, assigned_to }`
- Notes: does **not** change status
- Errors: 404, 422

## Endpoint: Change status

- Method: `POST`
- Path: `/tickets/{id}/status`
- Request: `{ status }`
- Rules: only allowed transitions (see `src/backend/constants.py`)
- Errors: 400 illegal transition; 404

## Endpoint: Add comment

- Method: `POST`
- Path: `/tickets/{id}/comments`
- Request: `{ message, created_by }`
- Errors: 404, 422

## Endpoint: Export CSV

- Method: `GET`
- Path: `/tickets/export/csv`
- Query: `created_by` (required)
- Response: `text/csv` with ticket details + `comment_count`
