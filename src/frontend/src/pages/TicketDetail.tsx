import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { PRIORITIES, nextStatuses } from "../constants";
import { formatDateTime } from "../format";
import { userName } from "../mockData";
import type { Comment, Priority, Status, Ticket, User } from "../types";

type Props = {
  ticket: Ticket;
  comments: Comment[];
  users: User[];
  actingUserId: number;
  nextCommentId: number;
  onBack: () => void;
  onUpdate: (ticket: Ticket) => void;
  onStatusChange: (ticketId: number, status: Status) => void;
  onAddComment: (comment: Comment) => void;
};

export default function TicketDetail({
  ticket,
  comments,
  users,
  actingUserId,
  nextCommentId,
  onBack,
  onUpdate,
  onStatusChange,
  onAddComment,
}: Props) {
  const [title, setTitle] = useState(ticket.title);
  const [description, setDescription] = useState(ticket.description);
  const [priority, setPriority] = useState<Priority>(ticket.priority);
  const [assignedTo, setAssignedTo] = useState(ticket.assignedTo);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const allowed = nextStatuses(ticket.status);
  const statusOptions: Status[] = [ticket.status, ...allowed];

  useEffect(() => {
    setTitle(ticket.title);
    setDescription(ticket.description);
    setPriority(ticket.priority);
    setAssignedTo(ticket.assignedTo);
  }, [ticket]);

  function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError("Title and description are required.");
      return;
    }
    setError("");
    setInfo("Saved (mock — not persisted to API yet).");
    onUpdate({
      ...ticket,
      title: title.trim(),
      description: description.trim(),
      priority,
      assignedTo,
      updatedAt: new Date().toISOString(),
    });
  }

  function handleStatusChange(next: string) {
    if (next === ticket.status) return;
    setError("");
    onStatusChange(ticket.id, next as Status);
    setInfo(`Status updated to ${next} (mock).`);
  }

  function handleComment(e: FormEvent) {
    e.preventDefault();
    if (!message.trim()) {
      setError("Comment cannot be empty.");
      return;
    }
    setError("");
    onAddComment({
      id: nextCommentId,
      ticketId: ticket.id,
      message: message.trim(),
      createdBy: actingUserId,
      createdAt: new Date().toISOString(),
    });
    setMessage("");
    setInfo("Comment added (mock).");
  }

  return (
    <section>
      <button type="button" className="link" onClick={onBack}>
        ← Back to list
      </button>

      <h2>
        Ticket #{ticket.id}: {ticket.title}
      </h2>

      <div className="detail-layout">
        <form className="stack detail-main" onSubmit={handleSave}>
          <label>
            Title
            <input value={title} onChange={(e) => setTitle(e.target.value)} />
          </label>
          <label>
            Description
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </label>
          <label>
            Priority
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </label>
          <label>
            Assignee
            <select
              value={assignedTo}
              onChange={(e) => setAssignedTo(Number(e.target.value))}
            >
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Status
            <select
              value={ticket.status}
              onChange={(e) => handleStatusChange(e.target.value)}
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>
          {allowed.length === 0 && (
            <p className="muted">This status is final — no further changes.</p>
          )}
          <button type="submit">Save fields</button>
        </form>

        <aside className="detail-side">
          <div className="meta-card">
            <h3>Details</h3>
            <dl className="meta-list">
              <div>
                <dt>Created by</dt>
                <dd>{userName(users, ticket.createdBy)}</dd>
              </div>
              <div>
                <dt>Created</dt>
                <dd>{formatDateTime(ticket.createdAt)}</dd>
              </div>
              <div>
                <dt>Last updated</dt>
                <dd>{formatDateTime(ticket.updatedAt)}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>

      <div className="block">
        <h3>Comments</h3>
        {comments.length === 0 ? (
          <p className="muted">No comments yet.</p>
        ) : (
          <ul className="comments">
            {comments.map((c) => (
              <li key={c.id}>
                <strong>{userName(users, c.createdBy)}</strong>
                <span className="muted"> · {formatDateTime(c.createdAt)}</span>
                <p>{c.message}</p>
              </li>
            ))}
          </ul>
        )}
        <form className="stack" onSubmit={handleComment}>
          <label>
            Add comment
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>
          <button type="submit">Add comment</button>
        </form>
      </div>

      {error && <p className="error">{error}</p>}
      {info && <p className="info">{info}</p>}
    </section>
  );
}
