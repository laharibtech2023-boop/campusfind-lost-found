import { mockClaims, mockItems, mockUsers } from "../mock-data";
import { listClaims } from "./claims";
import { listItems } from "./items";
import { listUsers } from "./users";

export async function getAdminOverview() {
  const [items, claims, users] = await Promise.all([listItems(), listClaims(), listUsers()]);
  return {
    totalUsers: Math.max(1284, users.length),
    lostItems: items.filter((item) => item.status === "lost").length,
    foundItems: items.filter((item) => item.status === "found").length,
    pendingClaims: claims.filter((claim) => claim.status === "pending").length,
    reunitedItems: items.filter((item) => item.status === "reunited").length,
    recentItems: items.slice(0, 5),
    baselineItems: mockItems.length,
    baselineClaims: mockClaims.length,
    baselineUsers: mockUsers.length,
  };
}