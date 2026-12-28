import { mockNotifications } from "../mock-data";
import type { CampusNotification } from "../types";

const STORAGE_KEY = "campusfind.notifications.v1";

function readNotifications(): CampusNotification[] {
  if (typeof window === "undefined") return mockNotifications;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as CampusNotification[]) : mockNotifications;
  } catch {
    return mockNotifications;
  }
}

function writeNotifications(notifications: CampusNotification[]) {
  if (typeof window !== "undefined") window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
}

export async function listNotifications() { return readNotifications(); }
export async function markAsRead(id: string) {
  const notifications = readNotifications().map((notification) => notification.id === id ? { ...notification, read: true } : notification);
  writeNotifications(notifications);
  return notifications;
}
export async function markAllAsRead() {
  const notifications = readNotifications().map((notification) => ({ ...notification, read: true }));
  writeNotifications(notifications);
  return notifications;
}