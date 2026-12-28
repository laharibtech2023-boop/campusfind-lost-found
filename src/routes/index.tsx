import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Search, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SiteHeader, CampusFooter } from "@/components/site-header";
import { ItemArtwork } from "@/components/item-artwork";
import { ItemCard } from "@/components/item-card";
import { mockItems } from "@/lib/mock-data";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "CampusFind — Lost and found, brought together" },
    { name: "description", content: "Find lost belongings and help reunite your campus community with the things they value." },
    { property: "og:title", content: "CampusFind — Lost and found, brought together" },
    { property: "og:description", content: "Find lost belongings and help reunite your campus community with the things they value." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  const recent = mockItems.slice(0, 3);
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <section className="hero-wash overflow-hidden">
          <div className="page-wrap grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.06fr_.94fr] lg:items-center lg:py-24">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-campus-line bg-card/75 px-3 py-1.5 text-xs font-semibold text-muted-foreground shadow-sm"><span className="size-1.5 rounded-full bg-campus-blue" />The campus lost & found, reimagined</div>
              <h1 className="mt-6 max-w-2xl text-[2.8rem] font-bold leading-[1.03] tracking-[-0.065em] sm:text-6xl lg:text-[4.15rem]">Lost on campus?<br /><span className="text-campus-blue">Let’s bring it back.</span></h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">A missing notebook, a found set of keys, and a whole community ready to help. Find your way back to what matters.</p>
              <form action="/browse" method="get" className="surface-card mt-8 flex max-w-xl items-center gap-3 rounded-2xl p-2 sm:p-2.5">
                <Search className="ml-2 size-5 shrink-0 text-muted-foreground" />
                <Input name="q" aria-label="Search lost and found items" placeholder="Try ‘blue water bottle’" className="h-11 border-0 bg-transparent px-1 shadow-none focus-visible:ring-0" />
                <Button type="submit" className="h-11 shrink-0 rounded-xl px-4">Search</Button>
              </form>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground"><span className="font-medium">Popular:</span>{["Keys", "Water bottle", "ID card"].map((tag) => <Link key={tag} to="/browse" search={{ q: tag }} className="hover:text-campus-blue">{tag}</Link>)}</div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="h-12 rounded-xl px-5"><Link to="/browse" search={{ type: "lost" }}>Browse lost items<ArrowRight /></Link></Button>
                <Button asChild size="lg" variant="outline" className="h-12 rounded-xl px-5"><Link to="/browse" search={{ type: "found" }}>Browse found items</Link></Button>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[34rem] lg:ml-auto">
              <div className="absolute -right-4 -top-6 size-44 rounded-full bg-campus-blue/10 blur-3xl" />
              <div className="surface-card relative rotate-[1deg] rounded-[2rem] p-4 shadow-2xl shadow-primary/10 sm:p-5">
                <div className="flex items-center justify-between px-1 pb-4"><div><p className="text-sm font-bold tracking-tight">Recently reported</p><p className="mt-0.5 text-xs text-muted-foreground">Helping good things find their way</p></div><Link to="/browse" className="inline-flex items-center gap-1 text-xs font-semibold text-campus-blue">See all<ArrowUpRight className="size-3.5" /></Link></div>
                <div className="space-y-3">{recent.map((item, index) => <Link key={item.id} to="/items/$itemId" params={{ itemId: item.id }} className={`focus-ring flex items-center gap-3 rounded-2xl border border-border/70 p-2.5 transition hover:bg-muted/50 ${index === 0 ? "bg-campus-soft/45" : "bg-card"}`}><ItemArtwork item={item} className="size-[4.2rem] shrink-0 rounded-xl" /><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{item.title}</p><p className="mt-1 truncate text-xs text-muted-foreground">{item.location}</p><span className="mt-2 inline-flex text-[.68rem] font-semibold capitalize text-campus-blue">{item.status} · {item.category}</span></div><ArrowUpRight className="mr-1 size-4 shrink-0 text-muted-foreground" /></Link>)}</div>
                <div className="mt-4 flex items-center gap-3 rounded-2xl bg-primary p-4 text-primary-foreground"><span className="grid size-9 place-items-center rounded-xl bg-primary-foreground/10"><UsersRound className="size-4" /></span><p className="text-xs leading-5 text-primary-foreground/80"><strong className="text-primary-foreground">Small details make a big difference.</strong><br />A clear report can help someone get their day back.</p><Sparkles className="ml-auto size-4 shrink-0 text-primary-foreground/80" /></div>
              </div>
            </div>
          </div>
        </section>

        <section className="page-wrap grid grid-cols-2 gap-3 py-7 sm:grid-cols-4 sm:gap-4 sm:py-9" aria-label="CampusFind community statistics">
          {[{ value: "1,248", label: "items reunited" }, { value: "86", label: "active listings" }, { value: "42 min", label: "avg. first response" }, { value: "1 campus", label: "one helpful community" }].map((stat) => <div key={stat.label} className="rounded-2xl border border-border/80 bg-card px-4 py-4 sm:px-5"><p className="text-xl font-bold tracking-tight sm:text-2xl">{stat.value}</p><p className="mt-1 text-xs text-muted-foreground">{stat.label}</p></div>)}
        </section>

        <section className="page-wrap py-12 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">A little community goes a long way</p><h2 className="mt-2 text-2xl font-bold tracking-[-0.04em] sm:text-3xl">The latest campus finds</h2><p className="mt-2 text-sm text-muted-foreground">Fresh reports from around Northstar University.</p></div><Button asChild variant="outline" className="rounded-xl"><Link to="/browse">Explore all listings<ArrowRight /></Link></Button></div>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{recent.map((item) => <ItemCard key={item.id} item={item} />)}</div>
        </section>

        <section id="how-it-works" className="border-y border-border bg-muted/35 py-14 sm:py-16">
          <div className="page-wrap"><div className="max-w-xl"><p className="eyebrow">Simple by design</p><h2 className="mt-2 text-2xl font-bold tracking-[-0.04em] sm:text-3xl">Three steps. One happy reunion.</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">No more asking around in five different group chats. Your campus community is right here.</p></div><div className="mt-8 grid gap-4 md:grid-cols-3">{[{ n: "01", title: "Post a report", text: "Share what went missing or what you found, with a few details that matter." }, { n: "02", title: "Find a match", text: "Browse campus listings or get in touch when something looks familiar." }, { n: "03", title: "Meet and reunite", text: "Verify it’s yours and arrange a safe hand-off on campus." }].map((step) => <article key={step.n} className="surface-card rounded-2xl p-5 sm:p-6"><span className="text-xs font-bold tracking-[.15em] text-campus-blue">{step.n}</span><h3 className="mt-4 text-lg font-semibold">{step.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{step.text}</p></article>)}</div></div>
        </section>

        <section id="safety" className="page-wrap py-12 sm:py-16"><div className="grid gap-6 rounded-3xl border border-campus-line bg-campus-soft/60 p-6 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-8"><span className="grid size-12 place-items-center rounded-2xl bg-card text-campus-blue shadow-sm"><ShieldCheck className="size-6" /></span><div><p className="eyebrow">A note on safety</p><h2 className="mt-1 text-lg font-bold">Keep the hand-off kind and secure.</h2><p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">Meet in a public campus spot, verify the item with a private detail, and never post full student IDs or passwords.</p></div><Link to="/browse" className="inline-flex items-center gap-2 text-sm font-semibold text-campus-blue">Browse safely<ArrowRight className="size-4" /></Link></div></section>
      </main>
      <CampusFooter />
    </div>
  );
}
