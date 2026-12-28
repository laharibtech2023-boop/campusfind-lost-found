import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ItemArtwork } from "@/components/item-artwork";
import type { CampusItem } from "@/lib/types";

export function ItemCard({ item, compact = false }: { item: CampusItem; compact?: boolean }) {
  return (
    <article className="surface-card group overflow-hidden rounded-2xl transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/5">
      <Link to="/items/$itemId" params={{ itemId: item.id }} className="focus-ring block rounded-t-2xl">
        <ItemArtwork item={item} className={compact ? "h-36" : "h-48"} />
      </Link>
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between gap-3">
          <Badge className="status-pill border-0 capitalize" data-status={item.status}>{item.status}</Badge>
          <span className="truncate text-xs text-muted-foreground">{item.category}</span>
        </div>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link to="/items/$itemId" params={{ itemId: item.id }} className="focus-ring rounded-sm text-base font-semibold tracking-[-0.02em] group-hover:text-campus-blue">{item.title}</Link>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin className="size-3.5 shrink-0" /><span className="truncate">{item.location}</span></p>
          </div>
          <Link to="/items/$itemId" params={{ itemId: item.id }} className="focus-ring grid size-8 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition group-hover:border-campus-blue group-hover:text-campus-blue" aria-label={`View ${item.title}`}><ArrowUpRight className="size-4" /></Link>
        </div>
        <div className="flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
          <span>{new Date(`${item.date}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
          <span>Posted by {item.reporterName}</span>
        </div>
      </div>
    </article>
  );
}