import { createFileRoute } from "@tanstack/react-router";
import foundersImage from "@/assets/founders.png.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About T2T — A food-first infrastructure company." },
      {
        name: "description",
        content:
          "T2T is building a distributed retail layer for instant Indian food. Our origin, principles, and the team behind the system.",
      },
      { property: "og:title", content: "About T2T — food-first infrastructure." },
      {
        property: "og:description",
        content: "Origin, principles and team behind T2T.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="border-b border-hairline">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="max-w-4xl">
            <div className="eyebrow mb-6">About</div>
            <h1 className="display-xl text-5xl lg:text-7xl text-balance">
              A food-first infrastructure company for{" "}
              <span className="italic font-serif font-normal">urban India.</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed mt-8 max-w-[60ch]">
              We are not a restaurant, a cloud kitchen, a delivery app or a vending
              machine company. We are building a new distribution layer that places
              trusted, freshly prepared Indian meals exactly where people already move.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="mono-label text-muted-foreground mb-4">Principles</div>
          </div>
          <div className="lg:col-span-8">
            <ol className="grid gap-px bg-hairline border-y border-hairline">
              {[
                ["Food first", "The station exists to serve real meals — not to sell inventory."],
                ["Freshness measured", "If we can't print it on the pack, we don't claim it."],
                ["Density before geography", "We saturate a cluster before we open a city."],
                ["Operational honesty", "No fabricated metrics. Placeholder until pilot data stabilizes."],
                ["Quiet infrastructure", "The best station is one you barely notice — until you need it."],
              ].map(([t, b], i) => (
                <li
                  key={t}
                  className="bg-background grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-6 px-6 py-8"
                >
                  <span className="mono-label text-muted-foreground shrink-0">0{i + 1}</span>
                  <div>
                    <div className="text-xl font-medium tracking-tight">{t}</div>
                    <p className="text-sm text-muted-foreground mt-3 leading-relaxed max-w-[52ch]">{b}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-t border-hairline bg-secondary/40">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-20 lg:py-28">
          <div className="max-w-2xl mb-14">
            <div className="eyebrow mb-6">Founding team</div>
            <h2 className="display-xl text-4xl lg:text-5xl text-balance">
              Building for the moments between destinations.
            </h2>
          </div>
          <figure className="relative w-full aspect-[16/9] overflow-hidden bg-muted max-w-5xl">
            <img
              src={foundersImage.url}
              alt="Portrait of the T2T founding team."
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </figure>
        </div>
      </section>
    </>
  );
}
