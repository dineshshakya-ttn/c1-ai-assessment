# API Contract

Base URL (local): `http://127.0.0.1:8000`

**Live Swagger UI:** http://127.0.0.1:8000/docs — try every endpoint there.  
**OpenAPI JSON:** http://127.0.0.1:8000/openapi.json  

This file is the written onboard companion: method, path, and **sample** request/response bodies.

Error shape (many cases): `{ "detail": "message" }`  
Validation failures: HTTP **422** (FastAPI / Pydantic body).

---

## GET `/health`

**Response `200`**

```json
{ "status": "ok" }
```

---

## GET `/users`

**Response `200`**

```json
[
  {
    "id": 1,
    "name": "Alice Sharma",
    "email": "alice@example.com",
    "role": "agent"
  },
  {
    "id": 2,
    "name": "Bob Khan",
    "email": "bob@example.com",
    "role": "agent"
  }
]
```

---

## GET `/tickets`

Query (all optional): `status`, `priority`, `assigned_to`, `q` (title search).

Example: `GET /tickets?status=Open&q=password`

**Response `200`**

```json
[
  {
    "id": 1,
    "title": "Cannot reset password",
    "description": "User gets an error when clicking reset link.",
    "priority": "High",
    "status": "Open",
    "assigned_to": 1,
    "created_by": 2,
    "created_at": "2026-07-26T09:39:13",
    "updated_at": "2026-07-26T09:39:13"
  }
]
```

---

## POST `/tickets`

Creates a ticket; status is always **Open**.

**Request**

```json
{
  "title": "Printer not working",
  "description": "3rd floor printer shows offline.",
  "priority": "Medium",
  "assigned_to": 1,
  "created_by": 2
}
```

**Response `201`**

```json
{
  "id": 5,
  "title": "Printer not working",
  "description": "3rd floor printer shows offline.",
  "priority": "Medium",
  "status": "Open",
  "assigned_to": 1,
  "created_by": 2,
  "created_at": "2026-07-26T11:00:00",
  "updated_at": "2026-07-26T11:00:00"
}
```

**Errors:** `404` unknown user; `422` empty title / bad priority.

---

## GET `/tickets/{id}`

**Response `200`**

```json
{
  "id": 1,
  "title": "Cannot reset password",
  "description": "User gets an error when clicking reset link.",
  "priority": "High",
  "status": "Open",
  "assigned_to": 1,
  "created_by": 2,
  "created_at": "2026-07-26T09:39:13",
  "updated_at": "2026-07-26T09:39:13",
  "comments": [
    {
      "id": 1,
      "ticket_id": 1,
      "message": "Asked user for a screenshot of the error.",
      "created_by": 1,
      "created_at": "2026-07-26T09:39:13"
    }
  ]
}
```

**Errors:** `404` ticket not found.

---

## PATCH `/tickets/{id}`

Updates fields only (not status). Send any subset.

**Request**

```json
{
  "title": "Cannot reset password (urgent)",
  "priority": "High",
  "assigned_to": 3
}
```

**Response `200`** — full `TicketOut` (same shape as list item).

---

## POST `/tickets/{id}/status`

Apply one allowed transition. Rules: see `src/backend/constants.py`.

**Request**

```json
{ "status": "In Progress" }
```

**Response `200`** — updated ticket.

**Error `400` (illegal transition)**

```json
{ "detail": "Invalid status transition: Open → Closed" }
```

---

## POST `/tickets/{id}/comments`

**Request**

```json
{
  "message": "Reset link regenerated and sent.",
  "created_by": 1
}
```

**Response `201`**

```json
{
  "id": 4,
  "ticket_id": 1,
  "message": "Reset link regenerated and sent.",
  "created_by": 1,
  "created_at": "2026-07-26T11:05:00"
}
```

---

## GET `/tickets/export/csv?created_by={user_id}`

**Response `200`** — `text/csv` attachment.

Example header row:

```text
id,title,description,priority,status,assigned_to,created_by,created_at,updated_at,comment_count
```

**Errors:** `404` if `created_by` user does not exist.
