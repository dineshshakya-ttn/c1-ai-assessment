"""FastAPI app — ticket management API (Core)."""

from __future__ import annotations

import csv
import io
from datetime import datetime, timezone

from fastapi import Depends, FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from sqlalchemy import select
from sqlalchemy.orm import Session

from backend.constants import can_transition
from backend.deps import get_db
from backend.models import Comment, Ticket, User
from backend.schemas import (
    CommentCreate,
    CommentOut,
    StatusUpdate,
    TicketCreate,
    TicketDetailOut,
    TicketOut,
    TicketUpdate,
    UserOut,
)

app = FastAPI(
    title="TTN Support API",
    version="0.1.0",
    description=(
        "Internal support ticket API (Core). "
        "No auth — pass user ids in the body/query. "
        "See api-contract.md in the repo for sample JSON; "
        "use this /docs page to try endpoints."
    ),
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _user_or_404(db: Session, user_id: int) -> User:
    user = db.get(User, user_id)
    if user is None:
        raise HTTPException(status_code=404, detail=f"User {user_id} not found")
    return user


def _ticket_or_404(db: Session, ticket_id: int) -> Ticket:
    ticket = db.get(Ticket, ticket_id)
    if ticket is None:
        raise HTTPException(status_code=404, detail=f"Ticket {ticket_id} not found")
    return ticket


def _now() -> datetime:
    return datetime.now(timezone.utc)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/users", response_model=list[UserOut])
def list_users(db: Session = Depends(get_db)) -> list[User]:
    return list(db.scalars(select(User).order_by(User.id)).all())


@app.get("/tickets/export/csv")
def export_tickets_csv(
    created_by: int = Query(..., description="Export tickets created by this user"),
    db: Session = Depends(get_db),
) -> StreamingResponse:
    _user_or_404(db, created_by)
    tickets = list(
        db.scalars(
            select(Ticket)
            .where(Ticket.created_by == created_by)
            .order_by(Ticket.id)
        ).all()
    )

    users = {u.id: u.name for u in db.scalars(select(User)).all()}
    buffer = io.StringIO()
    writer = csv.writer(buffer)
    writer.writerow(
        [
            "id",
            "title",
            "description",
            "priority",
            "status",
            "assigned_to",
            "created_by",
            "created_at",
            "updated_at",
            "comment_count",
        ]
    )
    for t in tickets:
        comment_count = len(
            list(db.scalars(select(Comment).where(Comment.ticket_id == t.id)).all())
        )
        writer.writerow(
            [
                t.id,
                t.title,
                t.description,
                t.priority,
                t.status,
                users.get(t.assigned_to, t.assigned_to),
                users.get(t.created_by, t.created_by),
                t.created_at.isoformat() if t.created_at else "",
                t.updated_at.isoformat() if t.updated_at else "",
                comment_count,
            ]
        )

    buffer.seek(0)
    filename = f"my-tickets-user-{created_by}.csv"
    return StreamingResponse(
        iter([buffer.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )


@app.get("/tickets", response_model=list[TicketOut])
def list_tickets(
    status: str | None = None,
    priority: str | None = None,
    assigned_to: int | None = None,
    q: str | None = None,
    db: Session = Depends(get_db),
) -> list[Ticket]:
    stmt = select(Ticket)
    if status:
        stmt = stmt.where(Ticket.status == status)
    if priority:
        stmt = stmt.where(Ticket.priority == priority)
    if assigned_to is not None:
        stmt = stmt.where(Ticket.assigned_to == assigned_to)
    if q:
        stmt = stmt.where(Ticket.title.ilike(f"%{q.strip()}%"))
    stmt = stmt.order_by(Ticket.updated_at.desc(), Ticket.id.desc())
    return list(db.scalars(stmt).all())


@app.post("/tickets", response_model=TicketOut, status_code=201)
def create_ticket(body: TicketCreate, db: Session = Depends(get_db)) -> Ticket:
    _user_or_404(db, body.assigned_to)
    _user_or_404(db, body.created_by)

    ticket = Ticket(
        title=body.title,
        description=body.description,
        priority=body.priority,
        status="Open",
        assigned_to=body.assigned_to,
        created_by=body.created_by,
        created_at=_now(),
        updated_at=_now(),
    )
    db.add(ticket)
    db.commit()
    db.refresh(ticket)
    return ticket


@app.get("/tickets/{ticket_id}", response_model=TicketDetailOut)
def get_ticket(ticket_id: int, db: Session = Depends(get_db)) -> TicketDetailOut:
    ticket = _ticket_or_404(db, ticket_id)
    comments = list(
        db.scalars(
            select(Comment)
            .where(Comment.ticket_id == ticket_id)
            .order_by(Comment.id)
        ).all()
    )
    return TicketDetailOut(
        id=ticket.id,
        title=ticket.title,
        description=ticket.description,
        priority=ticket.priority,
        status=ticket.status,
        assigned_to=ticket.assigned_to,
        created_by=ticket.created_by,
        created_at=ticket.created_at,
        updated_at=ticket.updated_at,
        comments=[CommentOut.model_validate(c) for c in comments],
    )


@app.patch("/tickets/{ticket_id}", response_model=TicketOut)
def update_ticket(
    ticket_id: int,
    body: TicketUpdate,
    db: Session = Depends(get_db),
) -> Ticket:
    ticket = _ticket_or_404(db, ticket_id)

    if body.title is not None:
        ticket.title = body.title
    if body.description is not None:
        ticket.description = body.description
    if body.priority is not None:
        ticket.priority = body.priority
    if body.assigned_to is not None:
        _user_or_404(db, body.assigned_to)
        ticket.assigned_to = body.assigned_to

    ticket.updated_at = _now()
    db.commit()
    db.refresh(ticket)
    return ticket


@app.post("/tickets/{ticket_id}/status", response_model=TicketOut)
def change_status(
    ticket_id: int,
    body: StatusUpdate,
    db: Session = Depends(get_db),
) -> Ticket:
    ticket = _ticket_or_404(db, ticket_id)

    if body.status == ticket.status:
        return ticket

    if not can_transition(ticket.status, body.status):
        raise HTTPException(
            status_code=400,
            detail=(
                f"Invalid status transition: {ticket.status} → {body.status}"
            ),
        )

    ticket.status = body.status
    ticket.updated_at = _now()
    db.commit()
    db.refresh(ticket)
    return ticket


@app.post(
    "/tickets/{ticket_id}/comments",
    response_model=CommentOut,
    status_code=201,
)
def add_comment(
    ticket_id: int,
    body: CommentCreate,
    db: Session = Depends(get_db),
) -> Comment:
    _ticket_or_404(db, ticket_id)
    _user_or_404(db, body.created_by)

    comment = Comment(
        ticket_id=ticket_id,
        message=body.message,
        created_by=body.created_by,
        created_at=_now(),
    )
    db.add(comment)
    ticket = _ticket_or_404(db, ticket_id)
    ticket.updated_at = _now()
    db.commit()
    db.refresh(comment)
    return comment
