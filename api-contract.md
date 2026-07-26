# API Contract

Draft for Phase 3. Paths may be prefixed with `/api` via Vite proxy.

## Endpoint: List tickets

- Method: `GET`
- Path: `/tickets`
- Purpose: List tickets with optional filters
- Query: `status`, `priority`, `assigned_to`, `q` (text search on title)
- Response: array of ticket summaries

## Endpoint: Create ticket

- Method: `POST`
- Path: `/tickets`
- Purpose: Create ticket (status defaults to Open)
- Request: `{ title, description, priority, assigned_to, created_by }`
- Validation: required fields; users must exist
- Errors: 400 validation

## Endpoint: Get ticket

- Method: `GET`
- Path: `/tickets/{id}`
- Purpose: Detail + comments
- Errors: 404

## Endpoint: Update ticket fields

- Method: `PATCH`
- Path: `/tickets/{id}`
- Purpose: Update title, description, priority, assignee (not status)
- Errors: 400, 404

## Endpoint: Change status

- Method: `POST`
- Path: `/tickets/{id}/status`
- Purpose: Apply one allowed transition
- Request: `{ status }`
- Errors: 400 illegal transition, 404

## Endpoint: Add comment

- Method: `POST`
- Path: `/tickets/{id}/comments`
- Request: `{ message, created_by }`
- Errors: 400, 404

## Endpoint: Export CSV

- Method: `GET`
- Path: `/tickets/export/csv`
- Query: `created_by` (user id)
- Purpose: Export tickets created by that user
- Response: `text/csv`

## Endpoint: List users (seed helper)

- Method: `GET`
- Path: `/users`
- Purpose: Populate UI selects from seed data
