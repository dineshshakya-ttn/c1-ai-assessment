"""Pydantic request/response schemas."""

from __future__ import annotations

from datetime import datetime

from pydantic import BaseModel, Field, field_validator

from backend.constants import PRIORITIES, STATUSES


class UserOut(BaseModel):
    id: int
    name: str
    email: str
    role: str

    model_config = {"from_attributes": True}


class CommentOut(BaseModel):
    id: int
    ticket_id: int
    message: str
    created_by: int
    created_at: datetime

    model_config = {"from_attributes": True}


class TicketOut(BaseModel):
    id: int
    title: str
    description: str
    priority: str
    status: str
    assigned_to: int
    created_by: int
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class TicketDetailOut(TicketOut):
    comments: list[CommentOut] = []


class TicketCreate(BaseModel):
    title: str
    description: str
    priority: str
    assigned_to: int
    created_by: int

    @field_validator("title", "description")
    @classmethod
    def not_blank(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("must not be empty")
        return cleaned

    @field_validator("priority")
    @classmethod
    def valid_priority(cls, value: str) -> str:
        if value not in PRIORITIES:
            raise ValueError(f"must be one of: {', '.join(PRIORITIES)}")
        return value


class TicketUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    priority: str | None = None
    assigned_to: int | None = None

    @field_validator("title", "description")
    @classmethod
    def not_blank_optional(cls, value: str | None) -> str | None:
        if value is None:
            return value
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("must not be empty")
        return cleaned

    @field_validator("priority")
    @classmethod
    def valid_priority_optional(cls, value: str | None) -> str | None:
        if value is None:
            return value
        if value not in PRIORITIES:
            raise ValueError(f"must be one of: {', '.join(PRIORITIES)}")
        return value


class StatusUpdate(BaseModel):
    status: str = Field(..., description="Target status")

    @field_validator("status")
    @classmethod
    def valid_status(cls, value: str) -> str:
        if value not in STATUSES:
            raise ValueError(f"must be one of: {', '.join(STATUSES)}")
        return value


class CommentCreate(BaseModel):
    message: str
    created_by: int

    @field_validator("message")
    @classmethod
    def not_blank(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("must not be empty")
        return cleaned
