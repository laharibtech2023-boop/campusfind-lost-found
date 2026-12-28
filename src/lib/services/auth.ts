import { mockUsers } from "../mock-data";
import type { CampusUser } from "../types";

const SESSION_KEY = "campusfind.session.v1";

export async function signIn(email: string, password: string): Promise<CampusUser> {
  if (!email.trim() || password.length < 6) throw new Error("Enter a campus email and a password of at least 6 characters.");
  const user = mockUsers.find((candidate) => candidate.email.toLowerCase() === email.toLowerCase()) ?? mockUsers[0];
  if (!user) throw new Error("No demo account is available.");
  if (typeof window !== "undefined") window.localStorage.setItem(SESSION_KEY, user.id);
  return user;
}

export async function signUp(email: string, fullName: string): Promise<CampusUser> {
  if (!email.trim() || !fullName.trim()) throw new Error("Enter your name and college email.");
  const user: CampusUser = {
    id: `user-${Date.now()}`,
    fullName: fullName.trim(),
    email: email.trim(),
    studentId: "",
    department: "",
    courseYear: "",
    phone: "",
    avatarInitials: fullName.trim().split(/\s+/).slice(0, 2).map((part) => part[0] ?? "").join("").toUpperCase(),
    role: "student",
  };
  if (typeof window !== "undefined") window.localStorage.setItem(SESSION_KEY, user.id);
  return user;
}

export async function signOut() {
  if (typeof window !== "undefined") window.localStorage.removeItem(SESSION_KEY);
}

export async function getCurrentUser() {
  if (typeof window === "undefined") return mockUsers[0] ?? null;
  const id = window.localStorage.getItem(SESSION_KEY);
  return mockUsers.find((user) => user.id === id) ?? mockUsers[0] ?? null;
}