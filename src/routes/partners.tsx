import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "Partner with T2T — Coming soon." },
      {
        name: "description",
        content:
          "Partnerships with offices, hospitals, universities, hostels and industrial campuses — coming soon.",
      },
      { property: "og:title", content: "Partner with T2T — Coming soon." },
      {
        property: "og:description",
        content: "Partnerships coming soon.",
      },
    ],
  }),
  component: PartnersPage,
});

function PartnersPage() {
  return (
    <section className="mx-auto max-w-[1400px] px-6 lg:px-10 pt-24 pb-32 lg:pt-32 lg:pb-40">
      <div className="max-w-3xl">
        <div className="eyebrow mb-6">For location partners</div>
        <h1 className="display-xl text-5xl lg:text-7xl text-balance">
          Coming <span className="italic font-serif font-normal">soon.</span>
        </h1>
        <p className="text-muted-foreground text-lg leading-relaxed mt-8 max-w-[60ch]">
          We're finalising our partnership programme for offices, campuses, hospitals,
          hostels and industrial locations. Details and applications will open shortly.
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
