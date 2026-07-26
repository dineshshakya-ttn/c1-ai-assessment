export type Priority = "Low" | "Medium" | "High";

export type Status =
  | "Open"
  | "In Progress"
  | "Resolved"
  | "Closed"
  | "Cancelled";

export type User = {
  id: number;
  name: string;
  email: string;
  role: string;
};

export type Comment = {
  id: number;
  ticketId: number;
  message: string;
  createdBy: number;
  createdAt: string;
};

export type Ticket = {
  id: number;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  assignedTo: number;
  createdBy: number;
  createdAt: string;
  updatedAt: string;
};
