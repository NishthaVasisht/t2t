import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline bg-background">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2 mb-4">
              <span aria-hidden className="inline-block h-3 w-3 rounded-[2px] bg-foreground" />
              <span className="font-semibold tracking-tight text-lg">
                T2T<span className="text-accent">.</span>
              </span>
            </div>
            <div className="mono-label text-muted-foreground mb-6">
              Today → Tonight → Midnight → Tomorrow
            </div>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              A 24/7 distributed retail layer for freshly prepared Indian meals — placed
              where people already move, whatever the hour.
            </p>
            <p className="mono-label text-muted-foreground mt-8">
              Punjab · India
            </p>
          </div>

          <FooterCol title="Company">
            <FooterLink href="/about">About</FooterLink>
            <FooterLink href="/#how">How it works</FooterLink>
            <FooterLink href="/#network">Network</FooterLink>
            <FooterLink href="/#investors">Investors</FooterLink>
            <FooterLink href="/contact">Careers</FooterLink>
          </FooterCol>

          <FooterCol title="Partners">
            <FooterLink href="/partners">Partner with us</FooterLink>
            <FooterLink href="/#food">Menu formats</FooterLink>
            <FooterLink href="/#freshness">Food safety</FooterLink>
            <FooterLink href="/contact">Media inquiries</FooterLink>
          </FooterCol>

          <FooterCol title="Legal">
            <FooterLink href="/#legal">Privacy</FooterLink>
            <FooterLink href="/#legal">Terms</FooterLink>
            <FooterLink href="/#legal">Food safety policy</FooterLink>
            <FooterLink href="/#legal">Cookies</FooterLink>
          </FooterCol>
        </div>

        <div className="hairline-top mt-16 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="mono-label text-muted-foreground">
            © {new Date().getFullYear()} T2T · Today to Tomorrow
          </p>
        </div>

      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="md:col-span-2">
      <div className="mono-label text-foreground mb-4">{title}</div>
      <ul className="flex flex-col gap-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const internal = href.startsWith("/") && !href.includes("#");
  if (internal) {
    return (
      <li>
        <Link
          to={href}
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          {children}
        </Link>
      </li>
    );
  }
  return (
    <li>
      <a
        href={href}
        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        {children}
      </a>
    </li>
  );
}
