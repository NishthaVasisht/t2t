import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const NAV = [
  { label: "How it works", href: "/#how" },
  { label: "Food", href: "/#food" },
  { label: "Freshness", href: "/#freshness" },
  { label: "Network", href: "/#network" },
  { label: "Investors", href: "/#investors" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-hairline"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 h-16 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
        <div className="flex min-w-0 items-center gap-10">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span
              aria-hidden
              className="inline-block h-3 w-3 rounded-[2px] bg-foreground"
            />
            <span className="flex items-baseline gap-2">
              <span className="font-semibold tracking-tight text-[15px]">
                T2T<span className="text-accent">.</span>
              </span>
              <span className="mono-label hidden sm:inline text-muted-foreground">
                Today → Tomorrow
              </span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-7">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mono-label text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/about"
            className="mono-label hidden lg:inline-flex px-3 py-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="mono-label hidden lg:inline-flex px-3 py-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            Contact
          </Link>
          <Link
            to="/partners"
            className="mono-label inline-flex items-center gap-2 bg-foreground text-background px-4 py-2.5 hover:bg-foreground/90 transition-colors"
          >
            Partner with us
          </Link>
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="md:hidden ml-1 inline-flex items-center justify-center h-9 w-9 border border-hairline"
          >
            <span className="sr-only">Menu</span>
            <div className="flex flex-col gap-[3px]">
              <span className="block h-px w-4 bg-foreground" />
              <span className="block h-px w-4 bg-foreground" />
              <span className="block h-px w-4 bg-foreground" />
            </div>
          </button>
        </div>
      </div>

      {open ? (
        <div className="md:hidden border-t border-hairline bg-background">
          <div className="px-6 py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="mono-label py-2 text-foreground"
              >
                {item.label}
              </a>
            ))}
            <Link
              to="/about"
              onClick={() => setOpen(false)}
              className="mono-label py-2 text-foreground"
            >
              About
            </Link>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mono-label py-2 text-foreground"
            >
              Contact
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
