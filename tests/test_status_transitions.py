"""Integration tests for ticket status state machine (mandatory Core)."""

from __future__ import annotations

import pytest
from fastapi.testclient import TestClient

from backend.constants import ALLOWED_TRANSITIONS, can_transition


def create_open_ticket(client: TestClient) -> int:
    response = client.post(
        "/tickets",
        json={
            "title": "Test ticket",
            "description": "For status tests",
            "priority": "Medium",
            "assigned_to": 1,
            "created_by": 2,
        },
    )
    assert response.status_code == 201
    return response.json()["id"]


def test_can_transition_helper() -> None:
    assert can_transition("Open", "In Progress") is True
    assert can_transition("Open", "Cancelled") is True
    assert can_transition("Open", "Closed") is False
    assert can_transition("Closed", "Open") is False
    assert can_transition("Cancelled", "In Progress") is False


@pytest.mark.parametrize(
    "path",
    [
        ("Open", "In Progress"),
        ("Open", "Cancelled"),
        ("In Progress", "Resolved"),
        ("In Progress", "Cancelled"),
        ("Resolved", "Closed"),
    ],
)
def test_valid_transitions_succeed(
    client: TestClient, path: tuple[str, str]
) -> None:
    start, target = path
    ticket_id = create_open_ticket(client)

    current = "Open"
    if start != "Open":
        walk = {
            "In Progress": ["In Progress"],
            "Resolved": ["In Progress", "Resolved"],
            "Cancelled": ["Cancelled"],
            "Closed": ["In Progress", "Resolved", "Closed"],
        }[start]
        for step in walk:
            res = client.post(f"/tickets/{ticket_id}/status", json={"status": step})
            assert res.status_code == 200, res.text
            current = step
        assert current == start

    response = client.post(
        f"/tickets/{ticket_id}/status", json={"status": target}
    )
    assert response.status_code == 200, response.text
    assert response.json()["status"] == target


@pytest.mark.parametrize(
    "current,target",
    [
        ("Open", "Closed"),
        ("Open", "Resolved"),
        ("In Progress", "Open"),
        ("In Progress", "Closed"),
        ("Resolved", "Open"),
        ("Resolved", "Cancelled"),
        ("Closed", "Open"),
        ("Closed", "In Progress"),
        ("Cancelled", "Open"),
        ("Cancelled", "Resolved"),
    ],
)
def test_invalid_transitions_rejected(
    client: TestClient, current: str, target: str
) -> None:
    assert not can_transition(current, target)

    ticket_id = create_open_ticket(client)

    if current != "Open":
        walk = {
            "In Progress": ["In Progress"],
            "Resolved": ["In Progress", "Resolved"],
            "Closed": ["In Progress", "Resolved", "Closed"],
            "Cancelled": ["Cancelled"],
        }[current]
        for step in walk:
            res = client.post(f"/tickets/{ticket_id}/status", json={"status": step})
            assert res.status_code == 200, res.text

    response = client.post(
        f"/tickets/{ticket_id}/status", json={"status": target}
    )
    assert response.status_code == 400
    assert "Invalid status transition" in response.json()["detail"]


def test_all_allowed_pairs_are_covered() -> None:
    pairs = {
        (from_status, to_status)
        for from_status, targets in ALLOWED_TRANSITIONS.items()
        for to_status in targets
    }
    expected = {
        ("Open", "In Progress"),
        ("Open", "Cancelled"),
        ("In Progress", "Resolved"),
        ("In Progress", "Cancelled"),
        ("Resolved", "Closed"),
    }
    assert pairs == expected


def test_create_ticket_rejects_blank_title(client: TestClient) -> None:
    response = client.post(
        "/tickets",
        json={
            "title": "   ",
            "description": "Something",
            "priority": "Low",
            "assigned_to": 1,
            "created_by": 2,
        },
    )
    assert response.status_code == 422


def test_unknown_ticket_status_returns_404(client: TestClient) -> None:
    response = client.post(
        "/tickets/9999/status", json={"status": "In Progress"}
    )
    assert response.status_code == 404
