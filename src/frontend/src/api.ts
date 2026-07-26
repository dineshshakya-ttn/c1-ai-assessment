/** Thin API client for TTN Support backend (via Vite /api proxy). */

import type { Comment, Priority, Status, Ticket, User } from "./types";

const API_BASE = "/api";

type ApiTicket = {
  id: number;
  title: string;
  description: string;
  priority: string;
  status: string;
  assigned_to: number;
  created_by: number;
  created_at: string;
  updated_at: string;
  comments?: ApiComment[];
};

type ApiComment = {
  id: number;
  ticket_id: number;
  message: string;
  created_by: number;
  created_at: string;
};

type ApiUser = {
  id: number;
  name: string;
  email: string;
  role: string;
};

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options?.headers ?? {}) },
    ...options,
  });

  if (!res.ok) {
    let detail = res.statusText;
    try {
      const body = await res.json();
      if (typeof body.detail === "string") {
        detail = body.detail;
      } else if (Array.isArray(body.detail)) {
        detail = body.detail
          .map((d: { msg?: string }) => d.msg ?? JSON.stringify(d))
          .join("; ");
      }
    } catch {
      // keep statusText
    }
    throw new ApiError(res.status, detail);
  }

  if (res.status === 204) {
    return undefined as T;
  }
  return res.json() as Promise<T>;
}

function mapTicket(t: ApiTicket): Ticket {
  return {
    id: t.id,
    title: t.title,
    description: t.description,
    priority: t.priority as Priority,
    status: t.status as Status,
    assignedTo: t.assigned_to,
    createdBy: t.created_by,
    createdAt: String(t.created_at),
    updatedAt: String(t.updated_at),
  };
}

function mapComment(c: ApiComment): Comment {
  return {
    id: c.id,
    ticketId: c.ticket_id,
    message: c.message,
    createdBy: c.created_by,
    createdAt: String(c.created_at),
  };
}

function mapUser(u: ApiUser): User {
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
  };
}

export function userName(users: User[], id: number): string {
  return users.find((u) => u.id === id)?.name ?? `User #${id}`;
}

export async function fetchUsers(): Promise<User[]> {
  const data = await request<ApiUser[]>("/users");
  return data.map(mapUser);
}

export async function fetchTickets(filters: {
  status?: string;
  priority?: string;
  q?: string;
}): Promise<Ticket[]> {
  const params = new URLSearchParams();
  if (filters.status) params.set("status", filters.status);
  if (filters.priority) params.set("priority", filters.priority);
  if (filters.q) params.set("q", filters.q);
  const qs = params.toString();
  const data = await request<ApiTicket[]>(`/tickets${qs ? `?${qs}` : ""}`);
  return data.map(mapTicket);
}

export async function fetchTicketDetail(
  id: number
): Promise<{ ticket: Ticket; comments: Comment[] }> {
  const data = await request<ApiTicket>(`/tickets/${id}`);
  return {
    ticket: mapTicket(data),
    comments: (data.comments ?? []).map(mapComment),
  };
}

export async function createTicket(body: {
  title: string;
  description: string;
  priority: Priority;
  assignedTo: number;
  createdBy: number;
}): Promise<Ticket> {
  const data = await request<ApiTicket>("/tickets", {
    method: "POST",
    body: JSON.stringify({
      title: body.title,
      description: body.description,
      priority: body.priority,
      assigned_to: body.assignedTo,
      created_by: body.createdBy,
    }),
  });
  return mapTicket(data);
}

export async function updateTicket(
  id: number,
  body: {
    title: string;
    description: string;
    priority: Priority;
    assignedTo: number;
  }
): Promise<Ticket> {
  const data = await request<ApiTicket>(`/tickets/${id}`, {
    method: "PATCH",
    body: JSON.stringify({
      title: body.title,
      description: body.description,
      priority: body.priority,
      assigned_to: body.assignedTo,
    }),
  });
  return mapTicket(data);
}

export async function changeTicketStatus(
  id: number,
  status: Status
): Promise<Ticket> {
  const data = await request<ApiTicket>(`/tickets/${id}/status`, {
    method: "POST",
    body: JSON.stringify({ status }),
  });
  return mapTicket(data);
}

export async function addComment(
  ticketId: number,
  body: { message: string; createdBy: number }
): Promise<Comment> {
  const data = await request<ApiComment>(`/tickets/${ticketId}/comments`, {
    method: "POST",
    body: JSON.stringify({
      message: body.message,
      created_by: body.createdBy,
    }),
  });
  return mapComment(data);
}

export async function exportTicketsCsv(createdBy: number): Promise<void> {
  const res = await fetch(
    `${API_BASE}/tickets/export/csv?created_by=${createdBy}`
  );
  if (!res.ok) {
    throw new ApiError(res.status, "Could not export CSV");
  }
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `my-tickets-user-${createdBy}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
