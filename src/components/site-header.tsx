import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Bell, MapPin, Moon, Plus, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="focus-ring inline-flex items-center gap-2.5 rounded-xl" aria-label="CampusFind home">
      <span className="brand-mark"><MapPin className="size-[1.25rem]" strokeWidth={2.5} /></span>
      {!compact && <span className="text-[1.08rem] font-bold tracking-[-0.04em]">Campus<span className="text-campus-blue">Find</span></span>}
    </Link>
  );
}

export function SiteHeader() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("campusfind.theme.v1");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = saved ? saved === "dark" : prefersDark;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("campusfind.theme.v1", next ? "dark" : "light");
  }

  return (
    <header className="site-header sticky top-0 z-30 backdrop-blur-xl">
      <div className="page-wrap flex h-[4.35rem] items-center justify-between gap-5">
        <Brand />
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          <Link to="/browse" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">Browse items</Link>
          <a href="/#how-it-works" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">How it works</a>
          <a href="/#safety" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">Safety</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={toggleTheme}>
            {dark ? <Sun /> : <Moon />}
          </Button>
          <Link to="/sign-in" className="hidden px-2 py-2 text-sm font-semibold text-foreground sm:inline-flex">Sign in</Link>
          <Button asChild size="sm" className="h-9 rounded-xl px-3.5">
            <Link to="/report-lost"><Plus className="size-4" />Report an item</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

export function CampusFooter() {
  return (
    <footer className="border-t border-border bg-card/60">
      <div className="page-wrap grid gap-8 py-9 sm:grid-cols-[1fr_auto] sm:items-center">
        <div className="space-y-3">
          <Brand />
          <p className="max-w-md text-sm leading-6 text-muted-foreground">A little more connection. A lot less lost. A campus community helping good things find their way home.</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
          <Link to="/browse" className="hover:text-foreground">Browse items</Link>
          <Link to="/report-found" className="hover:text-foreground">Report found</Link>
          <a href="mailto:campusfind@northstar.edu" className="inline-flex items-center gap-1.5 hover:text-foreground"><Bell className="size-3.5" />Contact campus desk</a>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">© 2026 CampusFind · Built for the Northstar community</div>
    </footer>
  );
}