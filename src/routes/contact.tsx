import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact T2T — Coming soon." },
      {
        name: "description",
        content: "Contact channels for T2T — coming soon.",
      },
      { property: "og:title", content: "Contact T2T — Coming soon." },
      { property: "og:description", content: "Contact channels coming soon." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <section className="mx-auto max-w-[1400px] px-6 lg:px-10 pt-24 pb-32 lg:pt-32 lg:pb-40">
      <div className="max-w-3xl">
        <div className="eyebrow mb-6">Contact</div>
        <h1 className="display-xl text-5xl lg:text-7xl text-balance">
          Coming <span className="italic font-serif font-normal">soon.</span>
        </h1>
        <p className="text-muted-foreground text-lg leading-relaxed mt-8 max-w-[60ch]">
          Our contact channels for investors, media, hiring and food safety will be
          published here shortly.
        </p>
        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            to="/"
            className="mono-label inline-flex items-center gap-2 bg-foreground text-background px-6 py-4 hover:bg-foreground/90 transition-colors"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
