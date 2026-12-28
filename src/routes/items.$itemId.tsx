import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CalendarDays, MapPin, ShieldCheck, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SiteHeader, CampusFooter } from "@/components/site-header";
import { ItemArtwork } from "@/components/item-artwork";
import { ItemCard } from "@/components/item-card";
import { mockItems } from "@/lib/mock-data";
import { notFound } from "@tanstack/react-router";

export const Route = createFileRoute("/items/$itemId")({
  beforeLoad: ({ params }) => { if (!mockItems.some((item) => item.id === params.itemId)) throw notFound(); },
  head: () => ({ meta: [
    { title: "Campus item details — CampusFind" },
    { name: "description", content: "View a campus lost and found listing and learn how to safely reconnect with its owner." },
    { property: "og:title", content: "Campus item details — CampusFind" },
    { property: "og:description", content: "View a campus lost and found listing and learn how to safely reconnect with its owner." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ItemDetailPage,
});

function ItemDetailPage() {
  const { itemId } = Route.useParams();
  const item = mockItems.find((entry) => entry.id === itemId);
  if (!item) return null;
  const related = mockItems.filter((entry) => entry.id !== item.id && entry.category === item.category).slice(0, 2);
  return <div className="min-h-screen bg-background"><SiteHeader /><main className="page-wrap py-8 sm:py-11"><Link to="/browse" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" />Back to listings</Link>
    <div className="mt-6 grid gap-8 lg:grid-cols-[1.03fr_.97fr] lg:items-start"><section><ItemArtwork item={item} className="h-[21rem] rounded-3xl sm:h-[29rem]" /><div className="mt-4 grid grid-cols-3 gap-3">{[1, 2, 3].map((index) => <div key={index} className="item-art h-20 rounded-xl" data-artwork={item.category}><span className="text-xs font-medium text-muted-foreground">Photo {index}</span></div>)}</div></section>
      <section><div className="flex flex-wrap items-center gap-2"><Badge className="status-pill border-0 capitalize" data-status={item.status}>{item.status}</Badge><Badge variant="outline" className="rounded-full font-medium">{item.category}</Badge></div><h1 className="mt-4 text-3xl font-bold tracking-[-0.045em] sm:text-4xl">{item.title}</h1><p className="mt-4 text-sm leading-7 text-muted-foreground">{item.description}</p>
        <div className="mt-6 grid gap-3 rounded-2xl border border-border bg-card p-4 sm:grid-cols-2"><div className="flex gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-xl bg-campus-soft text-campus-blue"><MapPin className="size-4" /></span><div><p className="text-xs text-muted-foreground">{item.status === "lost" ? "Last seen" : "Found at"}</p><p className="mt-0.5 text-sm font-semibold">{item.location}</p></div></div><div className="flex gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-xl bg-campus-soft text-campus-blue"><CalendarDays className="size-4" /></span><div><p className="text-xs text-muted-foreground">Date reported</p><p className="mt-0.5 text-sm font-semibold">{new Date(`${item.date}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p></div></div></div>
        {item.identifyingDetails && <div className="mt-4 rounded-2xl border border-campus-line bg-campus-soft/50 p-4"><p className="flex items-center gap-2 text-xs font-semibold text-campus-blue"><ShieldCheck className="size-4" />Additional details</p><p className="mt-2 text-sm leading-6">{item.identifyingDetails}</p></div>}
        <div className="mt-6 flex items-center gap-3 border-y border-border py-4"><span className="grid size-10 place-items-center rounded-full bg-secondary text-sm font-bold">{item.reporterName.split(" ").map((part) => part[0] ?? "").join("").slice(0, 2)}</span><div><p className="text-sm font-semibold">Posted by {item.reporterName}</p><p className="mt-0.5 text-xs text-muted-foreground">Northstar campus community</p></div><UserRound className="ml-auto size-4 text-muted-foreground" /></div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">{item.status === "found" ? <Button asChild size="lg" className="h-12 flex-1 rounded-xl"><Link to="/claims/new" search={{ item: item.id }}>This might be mine<ArrowRight /></Link></Button> : <Button asChild size="lg" className="h-12 flex-1 rounded-xl"><Link to="/browse" search={{ q: item.category }}>Browse similar items<ArrowRight /></Link></Button>}<Button variant="outline" size="lg" className="h-12 rounded-xl" asChild><Link to="/sign-in">Contact reporter</Link></Button></div>
        <p className="mt-4 text-xs leading-5 text-muted-foreground">Keep the conversation on campus and arrange hand-offs in a public place. Never share passwords or full ID numbers.</p>
      </section></div>
    {related.length > 0 && <section className="mt-14 border-t border-border pt-9"><div className="flex items-end justify-between"><div><p className="eyebrow">You may also recognize</p><h2 className="mt-1 text-xl font-bold">Related listings</h2></div><Link to="/browse" search={{ category: item.category }} className="text-sm font-semibold text-campus-blue">View all<ArrowRight className="ml-1 inline size-4" /></Link></div><div className="mt-5 grid gap-4 sm:grid-cols-2">{related.map((entry) => <ItemCard key={entry.id} item={entry} compact />)}</div></section>}
  </main><CampusFooter /></div>;
}