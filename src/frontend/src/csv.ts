import type { Ticket } from "./types";
import { userName } from "./mockData";
import type { User } from "./types";

/** Build a CSV string for tickets created by a given user (mock export). */
export function ticketsToCsv(
  tickets: Ticket[],
  users: User[],
  createdBy: number
): string {
  const rows = tickets.filter((t) => t.createdBy === createdBy);
  const header = [
    "id",
    "title",
    "description",
    "priority",
    "status",
    "assigned_to",
    "created_by",
    "created_at",
    "updated_at",
  ].join(",");

  const body = rows.map((t) =>
    [
      t.id,
      quote(t.title),
      quote(t.description),
      t.priority,
      quote(t.status),
      quote(userName(users, t.assignedTo)),
      quote(userName(users, t.createdBy)),
      t.createdAt,
      t.updatedAt,
    ].join(",")
  );

  return [header, ...body].join("\n");
}

function quote(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

export function downloadCsv(filename: string, content: string): void {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
