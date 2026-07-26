"""Database engine and session helpers."""

from __future__ import annotations

import os
from pathlib import Path

from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

ROOT_DIR = Path(__file__).resolve().parents[2]
load_dotenv(ROOT_DIR / ".env")


def get_database_url() -> str:
    """Return SQLite URL; resolve relative paths from project root."""
    url = os.getenv("DATABASE_URL", "sqlite:///./database/tickets.db")
    prefix = "sqlite:///./"
    if url.startswith(prefix):
        relative = url[len(prefix) :]
        return f"sqlite:///{ROOT_DIR / relative}"
    return url


class Base(DeclarativeBase):
    pass


engine = create_engine(
    get_database_url(),
    connect_args={"check_same_thread": False},
)
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)
