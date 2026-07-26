# Review Fixes

| Finding | Action |
|---------|--------|
| Overbuilt bidirectional ORM relationships | Removed unused reverse relations on `User` |
| Port 8000 conflict when starting API twice | Documented single-process run; no code change needed |
| Test helper import path fragile | Inlined helper in test module |
| Ticket list sorted by id | Sorted by `updated_at` desc; list shows serial `#` |
