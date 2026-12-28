import { mockClaims } from "../mock-data";
import type { ClaimStatus, ItemClaim } from "../types";

const STORAGE_KEY = "campusfind.claims.v1";

function readClaims(): ItemClaim[] {
  if (typeof window === "undefined") return mockClaims;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as ItemClaim[]) : mockClaims;
  } catch {
    return mockClaims;
  }
}

export async function listClaims() { return readClaims(); }

export async function createClaim(itemId: string, claimantId: string, claimantName: string, details: string) {
  const claim: ItemClaim = {
    id: `claim-${Date.now()}`,
    itemId,
    claimantId,
    claimantName,
    submittedAt: new Date().toISOString(),
    status: "pending",
    details,
    history: [{ label: "Claim submitted", date: new Date().toLocaleDateString() }],
  };
  const claims = [claim, ...readClaims()];
  if (typeof window !== "undefined") window.localStorage.setItem(STORAGE_KEY, JSON.stringify(claims));
  return claim;
}

export async function updateClaimStatus(id: string, status: ClaimStatus) {
  const claims = readClaims().map((claim) => claim.id === id ? { ...claim, status, history: [...claim.history, { label: `Claim ${status}`, date: new Date().toLocaleDateString() }] } : claim);
  if (typeof window !== "undefined") window.localStorage.setItem(STORAGE_KEY, JSON.stringify(claims));
  return claims.find((claim) => claim.id === id) ?? null;
}