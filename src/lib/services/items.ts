import { mockItems } from "../mock-data";
import type { CampusItem, ItemDraft } from "../types";

const STORAGE_KEY = "campusfind.items.v1";

function readItems(): CampusItem[] {
  if (typeof window === "undefined") return mockItems;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as CampusItem[]) : mockItems;
  } catch {
    return mockItems;
  }
}

function writeItems(items: CampusItem[]) {
  if (typeof window !== "undefined") window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export async function listItems() {
  return readItems();
}

export async function getItem(id: string) {
  return readItems().find((item) => item.id === id) ?? null;
}

export async function createItem(draft: ItemDraft) {
  const item: CampusItem = {
    ...draft,
    id: `item-${Date.now()}`,
    postedAt: new Date().toISOString(),
    reporterName: draft.reporterName || "Campus community member",
  };
  writeItems([item, ...readItems()]);
  return item;
}

export async function updateItemStatus(id: string, status: CampusItem["status"]) {
  const items = readItems().map((item) => item.id === id ? { ...item, status } : item);
  writeItems(items);
  return items.find((item) => item.id === id) ?? null;
}

export async function deleteItem(id: string) {
  writeItems(readItems().filter((item) => item.id !== id));
}