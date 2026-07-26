import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { userName } from "../api";
import { PRIORITIES, nextStatuses } from "../constants";
import { formatDateTime } from "../format";
import type { Comment, Priority, Status, Ticket, User } from "../types";

type Props = {
  ticket: Ticket;
  comments: Comment[];
  users: User[];
  onBack: () => void;
  onUpdate: (fields: {
    title: string;
    description: string;
    priority: Priority;
    assignedTo: number;
  }) => Promise<void>;
  onStatusChange: (status: Status) => Promise<void>;
  onAddComment: (message: string) => Promise<void>;
};

export default function TicketDetail({
  ticket,
  comments,
  users,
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
  const [busy, setBusy] = useState(false);

  const allowed = nextStatuses(ticket.status);
  const statusOptions: Status[] = [ticket.status, ...allowed];

  useEffect(() => {
    setTitle(ticket.title);
    setDescription(ticket.description);
    setPriority(ticket.priority);
    setAssignedTo(ticket.assignedTo);
  }, [ticket]);

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError("Title and description are required.");
      return;
    }
    try {
      setBusy(true);
      setError("");
      await onUpdate({
        title: title.trim(),
        description: description.trim(),
        priority,
        assignedTo,
      });
      setInfo("Saved.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setBusy(false);
    }
  }

  async function handleStatusChange(next: string) {
    if (next === ticket.status) return;
    try {
      setBusy(true);
      setError("");
      await onStatusChange(next as Status);
      setInfo(`Status updated to ${next}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Status change failed");
    } finally {
      setBusy(false);
    }
  }

  async function handleComment(e: FormEvent) {
    e.preventDefault();
    if (!message.trim()) {
      setError("Comment cannot be empty.");
      return;
    }
    try {
      setBusy(true);
      setError("");
      await onAddComment(message.trim());
      setMessage("");
      setInfo("Comment added.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Comment failed");
    } finally {
      setBusy(false);
    }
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
              onChange={(e) => void handleStatusChange(e.target.value)}
              disabled={busy || allowed.length === 0}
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
          <button type="submit" disabled={busy}>
            {busy ? "Saving…" : "Save fields"}
          </button>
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
          <button type="submit" disabled={busy}>
            Add comment
          </button>
        </form>
      </div>

      {error && <p className="error">{error}</p>}
      {info && <p className="info">{info}</p>}
    </section>
  );
}
