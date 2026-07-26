"""Shared constants for ticket priority and status."""

PRIORITIES = ("Low", "Medium", "High")

STATUSES = (
    "Open",
    "In Progress",
    "Resolved",
    "Closed",
    "Cancelled",
)

# Allowed status transitions (from_status -> to_status)
ALLOWED_TRANSITIONS: dict[str, set[str]] = {
    "Open": {"In Progress", "Cancelled"},
    "In Progress": {"Resolved", "Cancelled"},
    "Resolved": {"Closed"},
    "Closed": set(),
    "Cancelled": set(),
}


def can_transition(current: str, new_status: str) -> bool:
    return new_status in ALLOWED_TRANSITIONS.get(current, set())
