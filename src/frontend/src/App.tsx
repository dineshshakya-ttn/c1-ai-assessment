import { useMemo, useState } from "react";
import { downloadCsv, ticketsToCsv } from "./csv";
import { MOCK_COMMENTS, MOCK_TICKETS, MOCK_USERS } from "./mockData";
import type { Comment, Status, Ticket } from "./types";
import TicketCreate from "./pages/TicketCreate";
import TicketDetail from "./pages/TicketDetail";
import TicketList from "./pages/TicketList";

type View = "list" | "create" | "detail";

export default function App() {
  const [users] = useState(MOCK_USERS);
  const [tickets, setTickets] = useState<Ticket[]>(MOCK_TICKETS);
  const [comments, setComments] = useState<Comment[]>(MOCK_COMMENTS);
  const [actingUserId, setActingUserId] = useState(MOCK_USERS[0].id);
  const [view, setView] = useState<View>("list");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [search, setSearch] = useState("");

  const selectedTicket = useMemo(
    () => tickets.find((t) => t.id === selectedId) ?? null,
    [tickets, selectedId]
  );

  const nextTicketId = Math.max(0, ...tickets.map((t) => t.id)) + 1;
  const nextCommentId = Math.max(0, ...comments.map((c) => c.id)) + 1;

  function openTicket(id: number) {
    setSelectedId(id);
    setView("detail");
  }

  function handleExport() {
    const csv = ticketsToCsv(tickets, users, actingUserId);
    downloadCsv(`my-tickets-user-${actingUserId}.csv`, csv);
  }

  function handleStatusChange(ticketId: number, status: Status) {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId
          ? { ...t, status, updatedAt: new Date().toISOString() }
          : t
      )
    );
  }

  return (
    <div className="app">
      <header className="top">
        <div>
          <h1>Support Tickets</h1>
          <p className="muted">Phase 2 UI — mock data (API comes in Phase 4)</p>
        </div>
        <label className="acting-user">
          Acting as
          <select
            value={actingUserId}
            onChange={(e) => setActingUserId(Number(e.target.value))}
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
        {view === "list" && (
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

        {view === "create" && (
          <TicketCreate
            users={users}
            actingUserId={actingUserId}
            nextId={nextTicketId}
            onCancel={() => setView("list")}
            onSave={(ticket) => {
              setTickets((prev) => [...prev, ticket]);
              setView("list");
            }}
          />
        )}

        {view === "detail" && selectedTicket && (
          <TicketDetail
            ticket={selectedTicket}
            comments={comments.filter((c) => c.ticketId === selectedTicket.id)}
            users={users}
            actingUserId={actingUserId}
            nextCommentId={nextCommentId}
            onBack={() => {
              setSelectedId(null);
              setView("list");
            }}
            onUpdate={(updated) => {
              setTickets((prev) =>
                prev.map((t) => (t.id === updated.id ? updated : t))
              );
            }}
            onStatusChange={handleStatusChange}
            onAddComment={(comment) => {
              setComments((prev) => [...prev, comment]);
            }}
          />
        )}
      </main>
    </div>
  );
}
