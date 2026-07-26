import { useState } from "react";
import type { FormEvent } from "react";
import { PRIORITIES, nextStatuses } from "../constants";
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
      <p className="muted">
        Status: <strong>{ticket.status}</strong> · Created by{" "}
        {userName(users, ticket.createdBy)}
      </p>

      <form className="stack" onSubmit={handleSave}>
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
        <button type="submit">Save fields</button>
      </form>

      <div className="block">
        <h3>Change status</h3>
        {allowed.length === 0 ? (
          <p className="muted">No further transitions from {ticket.status}.</p>
        ) : (
          <div className="row gap wrap">
            {allowed.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => onStatusChange(ticket.id, status)}
              >
                → {status}
              </button>
            ))}
          </div>
        )}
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
                <span className="muted"> · {c.createdAt}</span>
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
