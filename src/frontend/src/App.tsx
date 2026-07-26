import { useCallback, useEffect, useState } from "react";
import BrandLogo from "./BrandLogo";
import {
  ApiError,
  addComment,
  changeTicketStatus,
  createTicket,
  exportTicketsCsv,
  fetchTicketDetail,
  fetchTickets,
  fetchUsers,
  updateTicket,
} from "./api";
import type { Comment, Priority, Status, Ticket, User } from "./types";
import TicketCreate from "./pages/TicketCreate";
import TicketDetail from "./pages/TicketDetail";
import TicketList from "./pages/TicketList";

type View = "list" | "create" | "detail";

export default function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [actingUserId, setActingUserId] = useState<number | null>(null);
  const [view, setView] = useState<View>("list");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTickets = useCallback(async () => {
    const list = await fetchTickets({
      status: statusFilter || undefined,
      priority: priorityFilter || undefined,
      q: search.trim() || undefined,
    });
    setTickets(list);
  }, [statusFilter, priorityFilter, search]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        setError("");
        const loadedUsers = await fetchUsers();
        if (cancelled) return;
        setUsers(loadedUsers);
        setActingUserId((prev) => prev ?? loadedUsers[0]?.id ?? null);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof ApiError
              ? err.message
              : "Could not reach the API. Is the backend running on port 8000?"
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (loading) return;
    let cancelled = false;
    (async () => {
      try {
        setError("");
        await loadTickets();
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof ApiError
              ? err.message
              : "Could not load tickets."
          );
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [loadTickets, loading]);

  async function openTicket(id: number) {
    try {
      setError("");
      const detail = await fetchTicketDetail(id);
      setSelectedId(id);
      setSelectedTicket(detail.ticket);
      setComments(detail.comments);
      setView("detail");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to open ticket");
    }
  }

  async function handleExport() {
    if (actingUserId == null) return;
    try {
      setError("");
      await exportTicketsCsv(actingUserId);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Export failed");
    }
  }

  async function handleCreate(input: {
    title: string;
    description: string;
    priority: Priority;
    assignedTo: number;
  }) {
    if (actingUserId == null) return;
    await createTicket({
      ...input,
      createdBy: actingUserId,
    });
    await loadTickets();
    setView("list");
  }

  async function handleUpdate(fields: {
    title: string;
    description: string;
    priority: Priority;
    assignedTo: number;
  }) {
    if (selectedId == null) return;
    const updated = await updateTicket(selectedId, fields);
    setSelectedTicket(updated);
    setTickets((prev) =>
      prev.map((t) => (t.id === updated.id ? updated : t))
    );
  }

  async function handleStatusChange(status: Status) {
    if (selectedId == null) return;
    const updated = await changeTicketStatus(selectedId, status);
    setSelectedTicket(updated);
    setTickets((prev) =>
      prev.map((t) => (t.id === updated.id ? updated : t))
    );
  }

  async function handleAddComment(message: string) {
    if (selectedId == null || actingUserId == null) return;
    const comment = await addComment(selectedId, {
      message,
      createdBy: actingUserId,
    });
    setComments((prev) => [...prev, comment]);
    const detail = await fetchTicketDetail(selectedId);
    setSelectedTicket(detail.ticket);
  }

  return (
    <div className="app">
      <header className="top">
        <BrandLogo />
        <label className="acting-user">
          Acting as
          <select
            value={actingUserId ?? ""}
            onChange={(e) => setActingUserId(Number(e.target.value))}
            disabled={users.length === 0}
          >
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.role})
              </option>
            ))}
          </select>
        </label>
      </header>

      <main>
        {loading && <p className="muted">Loading…</p>}
        {error && <p className="error">{error}</p>}

        {!loading && view === "list" && (
          <TicketList
            tickets={tickets}
            users={users}
            statusFilter={statusFilter}
            priorityFilter={priorityFilter}
            search={search}
            onStatusFilter={setStatusFilter}
            onPriorityFilter={setPriorityFilter}
            onSearch={setSearch}
            onOpenTicket={openTicket}
            onCreate={() => setView("create")}
            onExport={handleExport}
          />
        )}

        {!loading && view === "create" && actingUserId != null && (
          <TicketCreate
            users={users}
            onCancel={() => setView("list")}
            onSave={handleCreate}
          />
        )}

        {!loading && view === "detail" && selectedTicket && actingUserId != null && (
          <TicketDetail
            ticket={selectedTicket}
            comments={comments}
            users={users}
            onBack={() => {
              setSelectedId(null);
              setSelectedTicket(null);
              setComments([]);
              setView("list");
              void loadTickets();
            }}
            onUpdate={handleUpdate}
            onStatusChange={handleStatusChange}
            onAddComment={handleAddComment}
          />
        )}
      </main>
    </div>
  );
}
