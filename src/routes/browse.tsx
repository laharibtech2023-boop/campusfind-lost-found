import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { useState } from "react";
import { Search, SlidersHorizontal, LayoutGrid, List as ListIcon, ArrowUpDown, MapPin, PackageOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SiteHeader, CampusFooter } from "@/components/site-header";
import { ItemCard } from "@/components/item-card";
import { mockItems } from "@/lib/mock-data";
import { itemCategories } from "@/lib/types";

const browseSearch = z.object({ q: z.string().optional(), type: z.string().optional(), category: z.string().optional(), location: z.string().optional(), sort: z.string().optional(), view: z.string().optional() });

export const Route = createFileRoute("/browse")({
  validateSearch: browseSearch,
  head: () => ({ meta: [
    { title: "Browse campus listings — CampusFind" },
    { name: "description", content: "Search lost and found listings from around the Northstar University campus." },
    { property: "og:title", content: "Browse campus listings — CampusFind" },
    { property: "og:description", content: "Search lost and found listings from around the Northstar University campus." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: BrowsePage,
});

function BrowsePage() {
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const [query, setQuery] = useState(filters.q ?? "");
  const update = (patch: Partial<{ q: string; type: string; category: string; location: string; sort: string; view: string }>) => navigate({ to: ".", search: (previous) => ({ ...previous, ...patch }) });
  const q = (filters.q ?? "").trim().toLowerCase();
  const type = filters.type ?? "all";
  const category = filters.category ?? "all";
  const location = filters.location ?? "all";
  const sort = filters.sort ?? "newest";
  const view = filters.view ?? "grid";
  const items = mockItems.filter((item) => {
    const matchSearch = !q || `${item.title} ${item.description} ${item.location} ${item.category}`.toLowerCase().includes(q);
    const matchType = type === "all" || item.status === type;
    const matchCategory = category === "all" || item.category === category;
    const matchLocation = location === "all" || item.location.toLowerCase().includes(location.toLowerCase());
    return matchSearch && matchType && matchCategory && matchLocation;
  }).sort((a, b) => sort === "oldest" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date));

  return <div className="min-h-screen bg-background"><SiteHeader /><main className="page-wrap py-9 sm:py-12">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Northstar University</p><h1 className="mt-2 text-3xl font-bold tracking-[-0.045em] sm:text-4xl">Browse campus items</h1><p className="mt-2 text-sm text-muted-foreground">A little searching can make someone’s day.</p></div><Button asChild className="rounded-xl"><Link to="/report-found">Report a found item</Link></Button></div>
    <div className="surface-card mt-7 rounded-2xl p-4 sm:p-5">
      <form className="flex gap-2" onSubmit={(event) => { event.preventDefault(); update({ q: query }); }}><div className="relative min-w-0 flex-1"><Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input aria-label="Search listings" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by item, detail, or location" className="h-11 rounded-xl pl-10" /></div><Button type="submit" className="h-11 rounded-xl px-5">Search</Button></form>
      <div className="mt-4 flex flex-wrap items-center gap-2.5"><span className="mr-1 inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground"><SlidersHorizontal className="size-3.5" />Filter by</span>
        <Select value={type} onValueChange={(value) => update({ type: value })}><SelectTrigger className="h-9 w-[132px] rounded-xl text-xs"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">Lost & found</SelectItem><SelectItem value="lost">Lost items</SelectItem><SelectItem value="found">Found items</SelectItem></SelectContent></Select>
        <Select value={category} onValueChange={(value) => update({ category: value })}><SelectTrigger className="h-9 w-[180px] rounded-xl text-xs"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All categories</SelectItem>{itemCategories.map((entry) => <SelectItem key={entry} value={entry}>{entry}</SelectItem>)}</SelectContent></Select>
        <Select value={location} onValueChange={(value) => update({ location: value })}><SelectTrigger className="h-9 w-[170px] rounded-xl text-xs"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All locations</SelectItem>{["Library", "Engineering", "Science Hall", "Student Centre", "Central quad", "Arts Centre"].map((entry) => <SelectItem key={entry} value={entry}>{entry}</SelectItem>)}</SelectContent></Select>
        <Select value={sort} onValueChange={(value) => update({ sort: value })}><SelectTrigger className="h-9 w-[142px] rounded-xl text-xs"><ArrowUpDown className="mr-1 size-3.5" /><SelectValue /></SelectTrigger><SelectContent><SelectItem value="newest">Newest first</SelectItem><SelectItem value="oldest">Oldest first</SelectItem></SelectContent></Select>
      </div>
    </div>
    <div className="mt-6 flex items-center justify-between gap-3"><p className="text-sm text-muted-foreground"><strong className="text-foreground">{items.length}</strong> {items.length === 1 ? "listing" : "listings"} found</p><div className="flex items-center gap-1 rounded-xl border border-border p-1"><Button variant={view === "grid" ? "secondary" : "ghost"} size="icon-sm" aria-label="Grid view" onClick={() => update({ view: "grid" })}><LayoutGrid /></Button><Button variant={view === "list" ? "secondary" : "ghost"} size="icon-sm" aria-label="List view" onClick={() => update({ view: "list" })}><ListIcon /></Button></div></div>
    {items.length ? <div className={`mt-4 grid gap-4 ${view === "list" ? "grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-3"}`}>{items.map((item) => <ItemCard key={item.id} item={item} compact={view === "list"} />)}</div> : <div className="surface-card mt-5 rounded-3xl px-6 py-16 text-center"><span className="mx-auto grid size-14 place-items-center rounded-2xl bg-campus-soft text-campus-blue"><PackageOpen className="size-6" /></span><h2 className="mt-4 text-lg font-semibold">No matches just yet</h2><p className="mt-1 text-sm text-muted-foreground">Try a different search or clear a filter.</p><Button variant="outline" className="mt-5 rounded-xl" onClick={() => { setQuery(""); navigate({ to: ".", search: {} }); }}>Clear filters</Button></div>}
    <p className="mt-8 flex items-center justify-center gap-1.5 text-xs text-muted-foreground"><MapPin className="size-3.5" /> Listings are shared by the Northstar campus community.</p>
  </main><CampusFooter /></div>;
}