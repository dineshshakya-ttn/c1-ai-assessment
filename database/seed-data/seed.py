"""Seed sample users, tickets, and comments."""

from __future__ import annotations

import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parents[2]
SRC_DIR = ROOT_DIR / "src"
if str(SRC_DIR) not in sys.path:
    sys.path.insert(0, str(SRC_DIR))

from backend.db import Base, SessionLocal, engine
from backend.models import Comment, Ticket, User


def seed() -> None:
    # Safety: ensure tables exist if someone skips alembic in a hurry
    Base.metadata.create_all(bind=engine)

    session = SessionLocal()
    try:
        if session.query(User).count() > 0:
            print("Seed skipped — users already exist.")
            return

        alice = User(name="Alice Sharma", email="alice@example.com", role="agent")
        bob = User(name="Bob Khan", email="bob@example.com", role="agent")
        cara = User(name="Cara Patel", email="cara@example.com", role="admin")
        session.add_all([alice, bob, cara])
        session.flush()

        t1 = Ticket(
            title="Cannot reset password",
            description="User gets an error when clicking reset link.",
            priority="High",
            status="Open",
            assigned_to=alice.id,
            created_by=bob.id,
        )
        t2 = Ticket(
            title="Slow dashboard load",
            description="Dashboard takes more than 10 seconds on first open.",
            priority="Medium",
            status="In Progress",
            assigned_to=bob.id,
            created_by=alice.id,
        )
        t3 = Ticket(
            title="Typo on invoice PDF",
            description="Company name is misspelled on the PDF footer.",
            priority="Low",
            status="Resolved",
            assigned_to=cara.id,
            created_by=alice.id,
        )
        t4 = Ticket(
            title="Old VPN access request",
            description="No longer needed — cancel this request.",
            priority="Low",
            status="Cancelled",
            assigned_to=alice.id,
            created_by=cara.id,
        )
        session.add_all([t1, t2, t3, t4])
        session.flush()

        session.add_all(
            [
                Comment(
                    ticket_id=t1.id,
                    message="Asked user for a screenshot of the error.",
                    created_by=alice.id,
                ),
                Comment(
                    ticket_id=t2.id,
                    message="Profiling the /dashboard endpoint now.",
                    created_by=bob.id,
                ),
                Comment(
                    ticket_id=t3.id,
                    message="Fix deployed; waiting for confirmation.",
                    created_by=cara.id,
                ),
            ]
        )
        session.commit()
        print("Seed complete: 3 users, 4 tickets, 3 comments.")
    except Exception:
        session.rollback()
        raise
    finally:
        session.close()


if __name__ == "__main__":
    seed()
