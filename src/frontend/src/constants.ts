import type { Status } from "./types";

export const PRIORITIES = ["Low", "Medium", "High"] as const;

export const ALLOWED_TRANSITIONS: Record<Status, Status[]> = {
  Open: ["In Progress", "Cancelled"],
  "In Progress": ["Resolved", "Cancelled"],
  Resolved: ["Closed"],
  Closed: [],
  Cancelled: [],
};

export function nextStatuses(current: Status): Status[] {
  return ALLOWED_TRANSITIONS[current];
}
