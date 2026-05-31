import { Link } from "@tanstack/react-router";
import { Snowflake } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[image:var(--gradient-primary)] text-primary-foreground">
            <Snowflake className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <div className="font-display text-lg font-semibold">Olive Tech</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Refrigerator Parts
            </div>
          </div>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <a
            href="#products"
            className="hidden text-muted-foreground transition-colors hover:text-foreground sm:inline"
          >
            Products
          </a>
          <a
            href="#contact"
            className="hidden text-muted-foreground transition-colors hover:text-foreground sm:inline"
          >
            Contact
          </a>
          <Link
            to="/admin"
            className="rounded-full border border-border px-4 py-1.5 text-xs font-medium transition-colors hover:bg-secondary"
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
