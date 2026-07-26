import type { Comment, Ticket, User } from "./types";

export const MOCK_USERS: User[] = [
  { id: 1, name: "Alice Sharma", email: "alice@example.com", role: "agent" },
  { id: 2, name: "Bob Khan", email: "bob@example.com", role: "agent" },
  { id: 3, name: "Cara Patel", email: "cara@example.com", role: "admin" },
];

export const MOCK_TICKETS: Ticket[] = [
  {
    id: 1,
    title: "Cannot reset password",
    description: "User gets an error when clicking reset link.",
    priority: "High",
    status: "Open",
    assignedTo: 1,
    createdBy: 2,
    createdAt: "2026-07-20T10:00:00Z",
    updatedAt: "2026-07-20T10:00:00Z",
  },
  {
    id: 2,
    title: "Slow dashboard load",
    description: "Dashboard takes more than 10 seconds on first open.",
    priority: "Medium",
    status: "In Progress",
    assignedTo: 2,
    createdBy: 1,
    createdAt: "2026-07-18T09:00:00Z",
    updatedAt: "2026-07-21T14:00:00Z",
  },
  {
    id: 3,
    title: "Typo on invoice PDF",
    description: "Company name is misspelled on the PDF footer.",
    priority: "Low",
    status: "Resolved",
    assignedTo: 3,
    createdBy: 1,
    createdAt: "2026-07-15T11:00:00Z",
    updatedAt: "2026-07-22T16:00:00Z",
  },
  {
    id: 4,
    title: "Old VPN access request",
    description: "No longer needed — cancel this request.",
    priority: "Low",
    status: "Cancelled",
    assignedTo: 1,
    createdBy: 3,
    createdAt: "2026-07-10T08:00:00Z",
    updatedAt: "2026-07-12T08:00:00Z",
  },
];

export const MOCK_COMMENTS: Comment[] = [
  {
    id: 1,
    ticketId: 1,
    message: "Asked user for a screenshot of the error.",
    createdBy: 1,
    createdAt: "2026-07-20T11:00:00Z",
  },
  {
    id: 2,
    ticketId: 2,
    message: "Profiling the /dashboard endpoint now.",
    createdBy: 2,
    createdAt: "2026-07-21T10:00:00Z",
  },
  {
    id: 3,
    ticketId: 3,
    message: "Fix deployed; waiting for confirmation.",
    createdBy: 3,
    createdAt: "2026-07-22T12:00:00Z",
  },
];

export function userName(users: User[], id: number): string {
  return users.find((u) => u.id === id)?.name ?? `User #${id}`;
}
