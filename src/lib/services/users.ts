import { mockUsers } from "../mock-data";
import type { CampusUser } from "../types";

const STORAGE_KEY = "campusfind.users.v1";

function readUsers(): CampusUser[] {
  if (typeof window === "undefined") return mockUsers;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as CampusUser[]) : mockUsers;
  } catch {
    return mockUsers;
  }
}

export async function listUsers() { return readUsers(); }
export async function getUser(id: string) { return readUsers().find((user) => user.id === id) ?? null; }

export async function updateUser(id: string, changes: Partial<Omit<CampusUser, "id" | "role">>) {
  const users = readUsers().map((user) => user.id === id ? { ...user, ...changes } : user);
  if (typeof window !== "undefined") window.localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  return users.find((user) => user.id === id) ?? null;
}