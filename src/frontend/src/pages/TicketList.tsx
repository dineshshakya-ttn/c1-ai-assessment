import type { Priority, Status, Ticket, User } from "../types";
import { userName } from "../mockData";

type Props = {
  tickets: Ticket[];
  users: User[];
  statusFilter: string;
  priorityFilter: string;
  search: string;
  onStatusFilter: (value: string) => void;
  onPriorityFilter: (value: string) => void;
  onSearch: (value: string) => void;
  onOpenTicket: (id: number) => void;
  onCreate: () => void;
  onExport: () => void;
};

export default function TicketList({
  tickets,
  users,
  statusFilter,
  priorityFilter,
  search,
  onStatusFilter,
  onPriorityFilter,
  onSearch,
  onOpenTicket,
  onCreate,
  onExport,
}: Props) {
  const filtered = tickets.filter((t) => {
    if (statusFilter && t.status !== statusFilter) return false;
    if (priorityFilter && t.priority !== priorityFilter) return false;
    if (search && !t.title.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <section>
      <div className="row between">
        <h2>Tickets</h2>
        <div className="row gap">
          <button type="button" onClick={onCreate}>
            New ticket
          </button>
          <button type="button" className="secondary" onClick={onExport}>
            Export my CSV
          </button>
        </div>
      </div>

      <div className="filters row gap wrap">
        <label>
          Search
          <input
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Title..."
          />
        </label>
        <label>
          Status
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilter(e.target.value)}
          >
            <option value="">All</option>
            {(
              [
                "Open",
                "In Progress",
                "Resolved",
                "Closed",
                "Cancelled",
              ] as Status[]
            ).map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label>
          Priority
          <select
            value={priorityFilter}
            onChange={(e) => onPriorityFilter(e.target.value)}
          >
            <option value="">All</option>
            {(["Low", "Medium", "High"] as Priority[]).map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
      </div>

      {filtered.length === 0 ? (
        <p className="muted">No tickets match these filters.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Assignee</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>
                  <button
                    type="button"
                    className="link"
                    onClick={() => onOpenTicket(t.id)}
                  >
                    {t.title}
                  </button>
                </td>
                <td>{t.priority}</td>
                <td>{t.status}</td>
                <td>{userName(users, t.assignedTo)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
