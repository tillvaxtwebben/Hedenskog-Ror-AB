import { Link, Outlet, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useReveal } from "@/hooks/use-reveal";
import { Droplet, Menu, X } from "lucide-react";

const nav = [
  { to: "/", label: "Hem" },
  { to: "/om-oss", label: "Om oss" },
  { to: "/tjanster", label: "Tjänster" },
  { to: "/projekt", label: "Projekt" },
  { to: "/kontakt", label: "Kontakt" },
] as const;

export function SiteLayout() {
  const { pathname } = useLocation();
  useReveal(pathname);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (y < 80) setHidden(false);
      else if (delta > 6) setHidden(true);
      else if (delta < -6) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header
        className={
          "sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/60 transition-transform duration-300 " +
          (hidden ? "-translate-y-full" : "translate-y-0")
        }
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-2 group min-w-0">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Droplet className="h-4 w-4" />
            </span>
            <span className="font-display text-base sm:text-lg tracking-tight truncate">
              Hedenskog <span className="text-accent">Rör AB</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            {nav.map((item) => {
              const active =
                item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={
                    "transition-colors hover:text-accent " +
                    (active ? "text-accent" : "text-foreground/80")
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            <Link
              to="/kontakt"
              className="hidden sm:inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
            >
              Boka jobb
            </Link>
            <button
              type="button"
              aria-label={open ? "Stäng meny" : "Öppna meny"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-border/60 text-foreground hover:bg-secondary/60"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="md:hidden border-t border-border/60 bg-background/95 backdrop-blur-md">
            <div className="mx-auto max-w-7xl px-4 py-3 flex flex-col gap-1">
              {nav.map((item) => {
                const active =
                  item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={
                      "rounded-md px-3 py-3 text-base transition-colors " +
                      (active
                        ? "bg-secondary text-accent"
                        : "text-foreground/90 hover:bg-secondary/60")
                    }
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                to="/kontakt"
                className="mt-1 inline-flex items-center justify-center rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
              >
                Boka jobb
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border/60 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col md:flex-row gap-4 justify-between text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Hedenskog Rör AB</p>
          <p>Auktoriserad VVS-installatör · Säker Vatten</p>
        </div>
      </footer>
    </div>
  );
}
