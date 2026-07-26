import { useState } from "react";
import type { FormEvent } from "react";
import { PRIORITIES } from "../constants";
import type { Priority, Ticket, User } from "../types";

type Props = {
  users: User[];
  actingUserId: number;
  nextId: number;
  onCancel: () => void;
  onSave: (ticket: Ticket) => void;
};

export default function TicketCreate({
  users,
  actingUserId,
  nextId,
  onCancel,
  onSave,
}: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [assignedTo, setAssignedTo] = useState(users[0]?.id ?? 1);
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError("Title and description are required.");
      return;
    }
    const now = new Date().toISOString();
    onSave({
      id: nextId,
      title: title.trim(),
      description: description.trim(),
      priority,
      status: "Open",
      assignedTo,
      createdBy: actingUserId,
      createdAt: now,
      updatedAt: now,
    });
  }

  return (
    <section>
      <h2>New ticket</h2>
      <form className="stack" onSubmit={handleSubmit}>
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

        {error && <p className="error">{error}</p>}

        <div className="row gap">
          <button type="submit">Create</button>
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}
