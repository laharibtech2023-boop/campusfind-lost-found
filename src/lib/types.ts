export const itemCategories = [
  "Electronics",
  "Documents and ID Cards",
  "Bags",
  "Books and Stationery",
  "Clothing",
  "Accessories",
  "Keys",
  "Water Bottles",
  "Other",
] as const;

export type ItemCategory = (typeof itemCategories)[number];
export type ItemStatus = "lost" | "found" | "reunited";
export type UserRole = "student" | "admin";
export type ClaimStatus = "pending" | "approved" | "rejected";

export interface CampusUser {
  id: string;
  fullName: string;
  email: string;
  studentId: string;
  department: string;
  courseYear: string;
  phone: string;
  avatarInitials: string;
  role: UserRole;
}

export interface CampusItem {
  id: string;
  title: string;
  category: ItemCategory;
  status: ItemStatus;
  description: string;
  location: string;
  date: string;
  postedAt: string;
  reporterId: string;
  reporterName: string;
  identifyingDetails?: string;
}

export interface ItemClaim {
  id: string;
  itemId: string;
  claimantId: string;
  claimantName: string;
  submittedAt: string;
  status: ClaimStatus;
  details: string;
  history: { label: string; date: string }[];
}

export interface CampusNotification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  kind: "claim" | "status" | "system";
}

export interface ItemDraft {
  title: string;
  category: ItemCategory;
  status: "lost" | "found";
  description: string;
  location: string;
  date: string;
  identifyingDetails: string;
  reporterId: string;
  reporterName: string;
}