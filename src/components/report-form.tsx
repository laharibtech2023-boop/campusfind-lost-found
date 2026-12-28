import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, ImagePlus, MapPin, ShieldCheck, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { SiteHeader, CampusFooter } from "@/components/site-header";
import { createItem } from "@/lib/services/items";
import { mockUsers } from "@/lib/mock-data";
import { itemCategories, type ItemCategory, type ItemStatus, type CampusItem } from "@/lib/types";

const locations = ["Main Library", "Engineering Building", "Science Hall", "Student Centre", "Central quad", "Arts Centre", "Learning Commons", "Other campus location"];

export function ReportForm({ status }: { status: "lost" | "found" }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<ItemCategory | "">("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [details, setDetails] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState<CampusItem | null>(null);
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  useEffect(() => {
    const urls = files.map((file) => URL.createObjectURL(file));
    setPreviews(urls);
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, [files]);

  function handleFiles(incoming: FileList | null) {
    if (!incoming) return;
    const selected = Array.from(incoming).filter((file) => file.type.startsWith("image/")).slice(0, 3);
    setFiles(selected);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (title.trim().length < 3) return setError("Add an item name with at least 3 characters.");
    if (!category || !location || !date) return setError("Choose a category, location, and date to continue.");
    if (new Date(`${date}T00:00:00`).getTime() > new Date(`${today}T23:59:59`).getTime()) return setError("The date cannot be in the future.");
    if (description.trim().length < 15) return setError("Add a little more detail (at least 15 characters) so people can help.");
    setError("");
    const user = mockUsers[0];
    const item = await createItem({
      title: title.trim(), category, status: status as ItemStatus, description: description.trim(), location, date,
      identifyingDetails: details.trim(), reporterId: user?.id ?? "demo-user", reporterName: user?.fullName ?? "Campus community member",
    });
    setSubmitted(item);
  }

  if (submitted) {
    return (
      <><SiteHeader /><main className="page-wrap flex min-h-[65vh] items-center justify-center py-16"><section className="surface-card w-full max-w-xl rounded-3xl p-8 text-center sm:p-12"><span className="mx-auto grid size-16 place-items-center rounded-2xl bg-campus-soft text-campus-blue"><CheckCircle2 className="size-8" /></span><p className="eyebrow mt-6">You did a good thing</p><h1 className="mt-2 text-3xl font-bold tracking-[-0.04em]">Your report is live.</h1><p className="mt-3 text-sm leading-6 text-muted-foreground">The campus community can now help reunite this {status === "lost" ? "item with you" : "item with its owner"}.</p><div className="mt-7 flex flex-wrap justify-center gap-3"><Button asChild className="rounded-xl"><Link to="/items/$itemId" params={{ itemId: submitted.id }}>View your report <ArrowRight /></Link></Button><Button variant="outline" className="rounded-xl" onClick={() => navigate({ to: "/browse" })}>Browse listings</Button></div></section></main><CampusFooter /></>
    );
  }

  const isLost = status === "lost";
  return (
    <><SiteHeader /><main className="page-wrap max-w-5xl py-10 sm:py-14">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" />Back home</Link>
      <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
        <section><p className="eyebrow">A small step, a big help</p><h1 className="mt-2 text-3xl font-bold tracking-[-0.045em] sm:text-4xl">{isLost ? "Tell us what went missing." : "Help something find its way home."}</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">Share a few clear details. We’ll make it easy for the right person to recognize it.</p>
          <form onSubmit={handleSubmit} className="surface-card mt-7 space-y-6 rounded-3xl p-5 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2"><Label htmlFor="item-title">Item name <span aria-hidden="true">*</span></Label><Input id="item-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Black laptop bag" required className="h-11 rounded-xl" /></div>
              <div className="space-y-2"><Label>Category <span aria-hidden="true">*</span></Label><Select value={category} onValueChange={(value) => setCategory(value as ItemCategory)}><SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder="Choose a category" /></SelectTrigger><SelectContent>{itemCategories.map((entry) => <SelectItem key={entry} value={entry}>{entry}</SelectItem>)}</SelectContent></Select></div>
              <div className="space-y-2"><Label htmlFor="item-date">{isLost ? "Date last seen" : "Date found"} <span aria-hidden="true">*</span></Label><Input id="item-date" type="date" max={today} value={date} onChange={(event) => setDate(event.target.value)} required className="h-11 rounded-xl" /></div>
              <div className="space-y-2 sm:col-span-2"><Label>Campus location <span aria-hidden="true">*</span></Label><Select value={location} onValueChange={setLocation}><SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder={isLost ? "Where did you last see it?" : "Where did you find it?"} /></SelectTrigger><SelectContent>{locations.map((entry) => <SelectItem key={entry} value={entry}>{entry}</SelectItem>)}</SelectContent></Select></div>
              <div className="space-y-2 sm:col-span-2"><Label htmlFor="item-description">Description <span aria-hidden="true">*</span></Label><Textarea id="item-description" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Color, brand, condition, or anything else that could help identify it…" required minLength={15} rows={4} className="rounded-xl" /><p className="text-right text-xs text-muted-foreground">{description.length} characters</p></div>
              <div className="space-y-2 sm:col-span-2"><Label htmlFor="item-details">Additional identifying details <span className="font-normal text-muted-foreground">(optional)</span></Label><Textarea id="item-details" value={details} onChange={(event) => setDetails(event.target.value)} placeholder="Keep one private detail back to help verify ownership." rows={2} className="rounded-xl" /></div>
            </div>
            <div className="space-y-2"><Label htmlFor="item-images">Photos <span className="font-normal text-muted-foreground">(up to 3)</span></Label><label htmlFor="item-images" className="focus-ring flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-campus-line bg-campus-soft/50 px-4 py-5 text-center transition hover:bg-campus-soft"><ImagePlus className="size-6 text-campus-blue" /><span className="text-sm font-semibold">Add item photos</span><span className="text-xs text-muted-foreground">Images preview locally and aren’t uploaded anywhere</span></label><Input id="item-images" type="file" accept="image/*" multiple className="sr-only" onChange={(event) => handleFiles(event.target.files)} />
              {previews.length > 0 && <div className="flex flex-wrap gap-3 pt-1">{previews.map((url, index) => <div key={url} className="relative size-20 overflow-hidden rounded-xl border border-border"><img src={url} alt={`Selected item preview ${index + 1}`} className="size-full object-cover" /><button type="button" className="absolute right-1 top-1 grid size-5 place-items-center rounded-full bg-background/90" aria-label={`Remove photo ${index + 1}`} onClick={() => setFiles((current) => current.filter((_, fileIndex) => fileIndex !== index))}><X className="size-3" /></button></div>)}</div>}
            </div>
            {error && <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</p>}
            <div className="flex flex-col-reverse justify-between gap-3 border-t border-border pt-5 sm:flex-row sm:items-center"><p className="flex items-center gap-2 text-xs text-muted-foreground"><ShieldCheck className="size-4 text-campus-blue" />Never share full ID numbers or sensitive personal details.</p><Button type="submit" size="lg" className="rounded-xl px-6">Publish {isLost ? "lost item" : "found item"}<ArrowRight /></Button></div>
          </form>
        </section>
        <aside className="surface-card rounded-2xl p-5"><span className="grid size-10 place-items-center rounded-xl bg-campus-soft text-campus-blue"><MapPin className="size-5" /></span><h2 className="mt-4 font-semibold">A safer reunion</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Meet in a public place on campus. Don’t publish student ID numbers or private contact details in your description.</p><Link to="/browse" className="mt-4 inline-block text-sm font-semibold text-campus-blue">See current listings <ArrowRight className="ml-1 inline size-4" /></Link></aside>
      </div>
    </main><CampusFooter /></>
  );
}