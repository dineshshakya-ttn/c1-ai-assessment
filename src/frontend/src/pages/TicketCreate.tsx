import { useState } from "react";
import type { FormEvent } from "react";
import { PRIORITIES } from "../constants";
import type { Priority, User } from "../types";

type Props = {
  users: User[];
  onCancel: () => void;
  onSave: (input: {
    title: string;
    description: string;
    priority: Priority;
    assignedTo: number;
  }) => Promise<void>;
};

export default function TicketCreate({ users, onCancel, onSave }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [assignedTo, setAssignedTo] = useState(users[0]?.id ?? 1);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError("Title and description are required.");
      return;
    }
    try {
      setSaving(true);
      setError("");
      await onSave({
        title: title.trim(),
        description: description.trim(),
        priority,
        assignedTo,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Create failed");
    } finally {
      setSaving(false);
    }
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
          <button type="submit" disabled={saving}>
            {saving ? "Creating…" : "Create"}
          </button>
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}
