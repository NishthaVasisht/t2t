import { createFileRoute, Link } from "@tanstack/react-router";
import heroStation from "@/assets/hero-station.jpg";
import packagePoha from "@/assets/package-poha.jpg";
import productionHub from "@/assets/production-hub.jpg";
import useCaseHospital from "@/assets/usecase-hospital.jpg";
import useCaseCampus from "@/assets/usecase-campus.jpg";
import useCaseTransit from "@/assets/usecase-transit.jpg";
import foodPaneer from "@/assets/food-paneer-bowl.jpg";
import foodIdli from "@/assets/food-idli.jpg";
import foodWrap from "@/assets/food-wrap.jpg";
import foodLassi from "@/assets/food-lassi.jpg";
import heroVideo from "@/assets/hero-station.mp4.asset.json";
import foundersImage from "@/assets/founders.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "T2T — Today to Tomorrow. Whatever the hour." },
      {
        name: "description",
        content:
          "T2T (Today to Tomorrow) is a 24/7 micro-station network for freshly prepared Indian meals — from morning to midnight to next morning, wherever people already move.",
      },
      { property: "og:title", content: "T2T — Today to Tomorrow." },
      {
        property: "og:description",
        content:
          "A 24/7 food-first micro-station network. Fresh Indian meals, whatever the hour.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Problem />
      <Solution />
      <NotAConvenienceStore />
      <UseCases />
      <Food />
      <Freshness />
      <Intelligence />
      <Network />
      <Investors />
      <Expansion />
      <Founders />
      <FinalCTA />
    </>
  );
}

/* ---------- HERO ---------- */

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 pt-14 pb-20 lg:pt-24 lg:pb-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10 items-end">
          <div className="lg:col-span-7 reveal">
            <div className="flex items-center gap-3 mb-8">
              <span className="relative inline-flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-accent flow-dot" />
                <span className="relative rounded-full bg-accent h-2 w-2" />
              </span>
              <span className="mono-label text-accent">
                T2T · Today → Tomorrow · Punjab · Live
              </span>
            </div>

            <h1 className="display-xl text-[52px] sm:text-[68px] lg:text-[92px] text-balance">
              Real meals.
              <br />
              <span className="italic font-serif font-normal text-muted-foreground">
                Whatever
              </span>{" "}
              the hour.
            </h1>

            <p className="mt-8 max-w-[52ch] text-lg text-muted-foreground text-pretty leading-relaxed">
              T2T — Today to Tomorrow — is a 24/7 food-first micro-station network.
              We place trusted, freshly prepared Indian meals exactly where people
              already move. Morning, midnight or the moment in between.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                to="/partners"
                className="mono-label inline-flex items-center gap-2 bg-foreground text-background px-6 py-4 hover:bg-foreground/90 transition-colors"
              >
                Partner with us →
              </Link>
              <a
                href="#how"
                className="mono-label inline-flex items-center gap-2 border border-foreground/20 px-6 py-4 hover:border-foreground transition-colors"
              >
                Explore the model
              </a>
              <a
                href="#investors"
                className="mono-label inline-flex items-center gap-2 px-4 py-4 text-muted-foreground hover:text-foreground transition-colors"
              >
                View our vision
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 reveal" style={{ animationDelay: "120ms" }}>
            <figure className="relative">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
                <video
                  src={heroVideo.url}
                  poster={heroStation}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="A professional taking a freshly packaged meal from a compact chilled T2T micro food station."
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/5" />
              </div>

              {/* Telemetry card */}
              <div className="absolute -bottom-6 -left-4 sm:-left-8 bg-background border border-hairline shadow-[0_8px_30px_rgb(0_0_0_/_0.06)] p-5 w-[260px]">
                <div className="flex items-center justify-between mb-4">
                  <span className="mono-label text-muted-foreground">Station BLR-04</span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent flow-dot" />
                    <span className="mono-label text-accent">Live</span>
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-medium tracking-tight">62<span className="text-lg text-muted-foreground">s</span></span>
                  <span className="mono-label text-muted-foreground">avg. purchase</span>
                </div>
                <div className="mt-4 h-1 bg-muted overflow-hidden">
                  <div className="h-full bg-accent" style={{ width: "84%" }} />
                </div>
                <div className="mt-2 flex justify-between mono-label text-muted-foreground">
                  <span>Shelf freshness</span>
                  <span>84%</span>
                </div>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- TICKER ---------- */

function Ticker() {
  const items = [
    "Office parks",
    "Hospitals",
    "Universities",
    "Hostels",
    "Industrial campuses",
    "Metro concourses",
    "Corporate lobbies",
    "Coaching centers",
    "Shift workplaces",
  ];
  const doubled = [...items, ...items];
  return (
    <div className="border-y border-hairline bg-muted/40 overflow-hidden">
      <div className="ticker flex gap-14 whitespace-nowrap py-5">
        {doubled.map((t, i) => (
          <span key={i} className="mono-label text-muted-foreground flex items-center gap-14">
            {t}
            <span aria-hidden className="h-1 w-1 rounded-full bg-muted-foreground/40" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- PROBLEM ---------- */

function Problem() {
  const items = [
    {
      code: "01 / Delivery",
      title: "Wait, fees, cold arrivals",
      body: "20–45 minute windows and last-mile fees don't fit lunch, breakfast, or a hospital visit.",
    },
    {
      code: "02 / Quick service",
      title: "Real estate bound",
      body: "Traditional QSR depends on high-rent frontage and long queues — it can't reach every doorstep.",
    },
    {
      code: "03 / Packaged snacks",
      title: "Weak freshness signal",
      body: "Ambient shelves are convenient but rarely feel like a real meal — and rarely feel Indian.",
    },
    {
      code: "04 / Street food",
      title: "Inconsistent by design",
      body: "Brilliant when it works. Uneven on hygiene, timing, portion and availability.",
    },
  ];
  return (
    <section className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 lg:py-32">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="eyebrow mb-6">01 · The gap</div>
          <h2 className="display-xl text-4xl lg:text-5xl text-balance">
            Convenience solved groceries.{" "}
            <span className="italic font-serif font-normal text-muted-foreground">
              Not everyday meals.
            </span>
          </h2>
        </div>
        <div className="lg:col-span-7">
          <p className="text-muted-foreground max-w-[52ch] text-lg leading-relaxed">
            Between the restaurant, the delivery app, the vending shelf and the tiffin box,
            Indian consumers still make daily compromises. T2T sits at the intersection of
            speed, trust, affordability and physical proximity.
          </p>
          <div className="mt-14 grid gap-px bg-hairline sm:grid-cols-2">
            {items.map((i) => (
              <div key={i.code} className="bg-background p-6 lg:p-8">
                <div className="mono-label text-muted-foreground mb-4">{i.code}</div>
                <h3 className="text-base font-medium mb-2">{i.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{i.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- SOLUTION / FLOW ---------- */

function Solution() {
  const steps = [
    {
      n: "01",
      label: "Production Hub",
      title: "Standardized central preparation",
      body: "Meals prepared under controlled protocols in regional hubs — consistent portioning, hygiene, taste.",
    },
    {
      n: "02",
      label: "Micro Station",
      title: "Demand-based replenishment",
      body: "Compact chilled displays refilled ahead of the location's own hunger curve.",
    },
    {
      n: "03",
      label: "Consumer",
      title: "Purchase in seconds",
      body: "Tap, scan, verify freshness on the label. Meal in hand in under 90 seconds.",
    },
  ];
  return (
    <section
      id="how"
      className="border-y border-hairline bg-secondary/50"
      style={{ scrollMarginTop: 80 }}
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 lg:py-32">
        <div className="max-w-2xl mb-14">
          <div className="eyebrow mb-6">02 · The model</div>
          <h2 className="display-xl text-4xl lg:text-5xl text-balance">
            A food network built around{" "}
            <span className="italic font-serif font-normal">where life happens.</span>
          </h2>
        </div>

        {/* Flow diagram */}
        <div className="relative">
          <div className="hidden md:block absolute top-6 left-[8%] right-[8%] h-px bg-hairline" aria-hidden />
          <div className="grid gap-10 md:grid-cols-3 relative">
            {steps.map((s, idx) => (
              <div key={s.n} className="bg-background border border-hairline p-8 relative">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <span className="h-3 w-3 rounded-full bg-accent flow-dot" style={{ animationDelay: `${idx * 0.4}s` }} />
                    <span className="mono-label text-accent">{s.n}</span>
                  </div>
                  <span className="mono-label text-muted-foreground">{s.label}</span>
                </div>
                <h3 className="text-xl font-medium mb-3 tracking-tight">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.body}</p>

                {idx < steps.length - 1 && (
                  <div className="hidden md:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 h-10 w-10 items-center justify-center bg-background border border-hairline">
                    <span className="text-foreground">→</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3 items-center">
          <img
            src={productionHub}
            alt="Standardized commissary kitchen where meals are prepared to protocol."
            width={1600}
            height={1008}
            loading="lazy"
            className="md:col-span-2 w-full h-full object-cover aspect-[16/9] bg-muted"
          />
          <div>
            <div className="mono-label text-muted-foreground mb-4">Protocol</div>
            <p className="text-base leading-relaxed">
              One recipe. One temperature curve. One packaging spec. Every meal traceable
              back to a batch, a hub and a preparation window.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- NOT A CONVENIENCE STORE ---------- */

function NotAConvenienceStore() {
  return (
    <section className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 lg:py-32">
      <div className="max-w-2xl mb-14">
        <div className="eyebrow mb-6">03 · Category</div>
        <h2 className="display-xl text-4xl lg:text-5xl text-balance">
          Not another convenience store.
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed mt-6">
          Traditional convenience retail is built around breadth. T2T is built around
          food, freshness and the specific rhythm of a single location.
        </p>
      </div>

      <div className="grid gap-px bg-hairline md:grid-cols-2">
        <div className="bg-background p-8 lg:p-12">
          <div className="mono-label text-muted-foreground mb-8">Convenience store</div>
          <ul className="space-y-4">
            {[
              "3,000+ SKUs across food, personal care and impulse",
              "Ambient-shelf logic optimized for shelf life",
              "Assortment set at chain level",
              "Freshness inferred, not shown",
              "Store as destination",
            ].map((t) => (
              <li key={t} className="flex gap-4 text-sm text-muted-foreground">
                <span aria-hidden className="mt-2 h-px w-4 bg-hairline shrink-0" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-background p-8 lg:p-12">
          <div className="mono-label text-accent mb-8">T2T micro-station</div>
          <ul className="space-y-4">
            {[
              "40–80 high-velocity SKUs, food-first",
              "Chilled logic optimized for daily freshness",
              "Assortment tuned per location and daypart",
              "Freshness measured and printed on the pack",
              "Station as background infrastructure",
            ].map((t) => (
              <li key={t} className="flex gap-4 text-sm">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- USE CASES ---------- */

function UseCases() {
  const cases = [
    {
      time: "07:40",
      title: "Breakfast before the shift",
      body: "Metro concourse, second cup of chai before the interchange.",
      img: useCaseTransit,
      w: 1408, h: 1008,
    },
    {
      time: "12:20",
      title: "Lunch between meetings",
      body: "Office tower lobby, a rice bowl grabbed on the walk back from a client call.",
      img: heroStation,
      w: 1600, h: 1920,
    },
    {
      time: "14:15",
      title: "Meal during a hospital visit",
      body: "Waiting area of a tertiary care hospital — real food beats a vending snack.",
      img: useCaseHospital,
      w: 1408, h: 1008,
    },
    {
      time: "16:30",
      title: "Between college classes",
      body: "Campus courtyard station, an idli set that arrived this morning.",
      img: useCaseCampus,
      w: 1408, h: 1008,
    },
  ];
  return (
    <section className="border-t border-hairline bg-secondary/40">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 lg:py-32">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="eyebrow mb-6">04 · Occasions</div>
            <h2 className="display-xl text-4xl lg:text-5xl text-balance">
              Built for the moments{" "}
              <span className="italic font-serif font-normal">between destinations.</span>
            </h2>
          </div>
          <div className="mono-label text-muted-foreground">A single day, four locations</div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cases.map((c) => (
            <article key={c.title} className="group">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
                <img
                  src={c.img}
                  alt={c.title}
                  width={c.w}
                  height={c.h}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute top-4 left-4 mono-label bg-background/85 backdrop-blur px-2 py-1">
                  {c.time}
                </div>
              </div>
              <h3 className="text-lg font-medium mt-5 tracking-tight">{c.title}</h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{c.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FOOD ---------- */

function Food() {
  const items = [
    { name: "Indori poha", tag: "Breakfast", img: packagePoha, w: 1200, h: 1200 },
    { name: "Idli · sambar · chutney", tag: "Breakfast", img: foodIdli, w: 1008, h: 1008 },
    { name: "Paneer rice bowl", tag: "Lunch", img: foodPaneer, w: 1008, h: 1008 },
    { name: "Paneer wrap", tag: "On-the-go", img: foodWrap, w: 1008, h: 1008 },
    { name: "Mango protein lassi", tag: "Beverage", img: foodLassi, w: 1008, h: 1008 },
  ];
  return (
    <section id="food" className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 lg:py-32" style={{ scrollMarginTop: 80 }}>
      <div className="max-w-2xl mb-14">
        <div className="eyebrow mb-6">05 · Food</div>
        <h2 className="display-xl text-4xl lg:text-5xl text-balance">
          Familiar food, redesigned for immediacy.
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed mt-6">
          A representative sample of formats we are building — not a final menu. Assortment
          adapts to the daypart and the location.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((i, idx) => (
          <article
            key={i.name}
            className={`group ${idx === 0 ? "sm:col-span-2 lg:row-span-2" : ""}`}
          >
            <div className="relative aspect-square w-full overflow-hidden bg-muted border border-hairline">
              <img
                src={i.img}
                alt={i.name}
                width={i.w}
                height={i.h}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <h3 className="text-base font-medium tracking-tight">{i.name}</h3>
              <span className="mono-label text-muted-foreground">{i.tag}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-3 hairline-top pt-8">
        {[
          ["Sourcing", "Ingredient standards defined at the hub, not the shelf."],
          ["Portions", "Realistic Indian meal portions — not tasting-menu miniatures."],
          ["Packaging", "Transparent containers; the meal is its own marketing."],
        ].map(([t, b]) => (
          <div key={t}>
            <div className="mono-label text-foreground mb-3">{t}</div>
            <p className="text-sm text-muted-foreground leading-relaxed">{b}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- FRESHNESS ---------- */

function Freshness() {
  return (
    <section
      id="freshness"
      className="border-y border-hairline bg-foreground text-background"
      style={{ scrollMarginTop: 80 }}
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-2 items-center">
          <div>
            <div className="mono-label text-background/60 mb-6">06 · Freshness</div>
            <h2 className="display-xl text-4xl lg:text-5xl text-balance">
              Freshness should be{" "}
              <span className="italic font-serif font-normal text-background/70">visible.</span>
            </h2>
            <p className="text-background/70 text-lg leading-relaxed mt-6 max-w-[48ch]">
              Trust should come from measurable transparency, not marketing claims. Every
              pack ships as its own spec sheet.
            </p>

            <dl className="mt-12 divide-y divide-white/10 border-y border-white/10">
              {[
                ["Packed at", "23 · 05 · 24  ·  08:45"],
                ["Batch", "POHA230524-A"],
                ["Kitchen source", "BLR-HUB-01 · Whitefield"],
                ["Consume within", "24 hours refrigerated"],
                ["Allergens", "Contains peanuts. May contain dairy."],
                ["Traceability", "Scan QR for ingredient lot data"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="grid grid-cols-[minmax(0,1fr)_auto] gap-6 py-4"
                >
                  <dt className="text-sm text-background/60">{k}</dt>
                  <dd className="font-mono text-sm text-background text-right">{v}</dd>
                </div>
              ))}
            </dl>

            {/* Timeline */}
            <div className="mt-12">
              <div className="flex items-center justify-between mono-label text-background/50 mb-3">
                <span>Prepared</span>
                <span>Replenished</span>
                <span>Purchased</span>
              </div>
              <div className="relative h-1 bg-white/10">
                <div className="absolute inset-y-0 left-0 w-[68%] bg-accent" />
                <span className="absolute -top-1 left-0 h-3 w-3 rounded-full bg-accent" />
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-accent" />
                <span className="absolute -top-1 left-[68%] h-3 w-3 rounded-full bg-accent flow-dot" />
              </div>
              <div className="mt-3 mono-label text-background/50">
                Real time: 4h 15m from prep · 1h 40m on shelf
              </div>
            </div>
          </div>

          <figure className="relative">
            <div className="relative aspect-square overflow-hidden bg-white/5 border border-white/10">
              <img
                src={packagePoha}
                alt="Transparent food container with a minimal spec-sheet-style label showing packed time, batch and consume-by."
                width={1200}
                height={1200}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground px-3 py-2">
              <div className="mono-label">Trace ID</div>
              <div className="font-mono text-sm">SITUS · POHA · 230524-A</div>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ---------- INTELLIGENCE ---------- */

function Intelligence() {
  return (
    <section className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 lg:py-32">
      <div className="grid gap-16 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5">
          <div className="eyebrow mb-6">07 · Operating system</div>
          <h2 className="display-xl text-4xl lg:text-5xl text-balance">
            The intelligence behind the shelf.
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mt-6">
            The T2T OS learns demand by location, SKU, hour and daypart to guide
            production planning, replenishment and waste control. It is an operational
            layer — not a marketing claim.
          </p>
          <ul className="mt-10 space-y-4 hairline-top pt-6">
            {[
              "Location-aware SKU forecasts",
              "Batch-level inventory aging",
              "Replenishment routing per cluster",
              "Waste attribution per SKU, per hour",
            ].map((t) => (
              <li key={t} className="flex items-center gap-4 text-sm">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <div className="border border-hairline bg-card p-6 lg:p-8">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 mb-6">
              <div className="min-w-0">
                <div className="mono-label text-muted-foreground">Ops · BLR Cluster 01</div>
                <div className="text-sm font-medium mt-1 truncate">Demand forecast · next 24h</div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="h-1.5 w-1.5 rounded-full bg-accent flow-dot" />
                <span className="mono-label text-accent">Streaming</span>
              </div>
            </div>

            <BarChart />

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-px bg-hairline">
              {[
                ["Fill rate", "98.2%"],
                ["Waste", "3.6%"],
                ["Units / station / day", "142"],
                ["Peak hit ratio", "0.91"],
              ].map(([k, v]) => (
                <div key={k} className="bg-card p-4">
                  <div className="mono-label text-muted-foreground">{k}</div>
                  <div className="text-2xl font-medium tracking-tight mt-1">{v}</div>
                </div>
              ))}
            </div>
            <p className="mono-label text-muted-foreground mt-4">
              Illustrative dashboard · Metrics anonymized from pilot operations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function BarChart() {
  const hours = [
    ["07", 0.25], ["08", 0.55], ["09", 0.9], ["10", 0.62], ["11", 0.48],
    ["12", 0.86], ["13", 1.0], ["14", 0.68], ["15", 0.38], ["16", 0.42],
    ["17", 0.6], ["18", 0.78], ["19", 0.55], ["20", 0.3], ["21", 0.22],
  ] as const;
  return (
    <div>
      <div className="flex items-end gap-1.5 h-40">
        {hours.map(([h, v]) => (
          <div key={h} className="flex-1 flex flex-col items-center gap-2">
            <div
              className="w-full bg-foreground/10"
              style={{ height: `${Number(v) * 100}%` }}
            >
              <div
                className="w-full bg-accent"
                style={{ height: `${Number(v) > 0.75 ? 100 : Number(v) * 80}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-1.5 mt-2">
        {hours.map(([h]) => (
          <div key={h} className="flex-1 text-center">
            <span className="mono-label text-muted-foreground text-[9px]">{h}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- NETWORK ---------- */

function Network() {
  const nodes = [
    { x: 20, y: 40, label: "Hub", type: "hub" },
    { x: 40, y: 25, label: "Office park", type: "point" },
    { x: 55, y: 55, label: "Hospital", type: "point" },
    { x: 70, y: 30, label: "University", type: "point" },
    { x: 82, y: 60, label: "Transit", type: "point" },
    { x: 45, y: 75, label: "Hostel", type: "point" },
    { x: 30, y: 65, label: "Corporate lobby", type: "point" },
  ];
  return (
    <section id="network" className="border-y border-hairline bg-secondary/50" style={{ scrollMarginTop: 80 }}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <div className="eyebrow mb-6">08 · Network</div>
            <h2 className="display-xl text-4xl lg:text-5xl text-balance">
              One food system.{" "}
              <span className="italic font-serif font-normal">Multiple access points.</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mt-6">
              A single production and replenishment architecture serves many demand
              environments — company-operated stations, partner-operated points, and
              institutional counters.
            </p>
            <ul className="mt-10 grid grid-cols-2 gap-x-8 gap-y-3 hairline-top pt-6">
              {[
                "Company micro-stations",
                "Office food points",
                "Hospital kiosks",
                "Campus counters",
                "Hostel locations",
                "Partner-operated points",
              ].map((t) => (
                <li key={t} className="text-sm flex items-center gap-3">
                  <span aria-hidden className="h-1 w-1 rounded-full bg-foreground" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] border border-hairline bg-background overflow-hidden">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                <defs>
                  <pattern id="grid" width="4" height="4" patternUnits="userSpaceOnUse">
                    <path d="M 4 0 L 0 0 0 4" fill="none" stroke="currentColor" strokeWidth="0.1" className="text-hairline" />
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#grid)" />
                {nodes.filter(n => n.type === "point").map((n, i) => (
                  <line key={i}
                    x1={20} y1={40}
                    x2={n.x} y2={n.y}
                    stroke="currentColor"
                    strokeWidth="0.15"
                    strokeDasharray="0.6 0.6"
                    className="text-foreground/30"
                  />
                ))}
              </svg>
              {nodes.map((n) => (
                <div
                  key={n.label}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${n.x}%`, top: `${n.y}%` }}
                >
                  {n.type === "hub" ? (
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-4 w-4 items-center justify-center">
                        <span className="absolute inset-0 rounded-full bg-accent/30 animate-ping" />
                        <span className="relative h-3 w-3 rounded-full bg-accent" />
                      </span>
                      <span className="mono-label text-foreground">{n.label}</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-foreground" />
                      <span className="mono-label text-muted-foreground whitespace-nowrap">{n.label}</span>
                    </div>
                  )}
                </div>
              ))}
              <div className="absolute bottom-3 right-3 mono-label text-muted-foreground">
                Cluster map · Illustrative
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2 mono-label text-muted-foreground">
                <span className="h-3 w-3 rounded-full bg-accent" /> Production hub
              </div>
              <div className="flex items-center gap-2 mono-label text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-foreground" /> Micro-station / access point
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- INVESTORS ---------- */

function Investors() {
  return (
    <section id="investors" className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 lg:py-32" style={{ scrollMarginTop: 80 }}>
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="eyebrow mb-6">09 · Investor</div>
          <h2 className="display-xl text-4xl lg:text-5xl text-balance">
            Building the distribution layer for instant Indian food.
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mt-6">
            High-frequency consumption. Fragmented current alternatives. Compact access
            points. Repeatable production. Dense local distribution. An accumulating
            location-level demand dataset.
          </p>
          <div className="mt-10">
            <a
              href="/contact"
              className="mono-label inline-flex items-center gap-2 border-b border-foreground pb-1"
            >
              Request the investor brief →
            </a>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-hairline border border-hairline">
            {[
              { k: "Transactions / station / day", v: "—", note: "Pilot in progress" },
              { k: "30-day repeat rate", v: "—", note: "Pilot in progress" },
              { k: "Gross margin (post-waste)", v: "—", note: "Pilot in progress" },
              { k: "Active access points", v: "—", note: "Pilot in progress" },
              { k: "Production utilization", v: "—", note: "Pilot in progress" },
              { k: "Waste ratio", v: "—", note: "Pilot in progress" },
            ].map((m) => (
              <div key={m.k} className="bg-background p-6 lg:p-8">
                <div className="mono-label text-muted-foreground">{m.k}</div>
                <div className="text-4xl font-medium tracking-tight mt-3">{m.v}</div>
                <div className="mono-label text-muted-foreground mt-2">{m.note}</div>
              </div>
            ))}
          </div>
          <p className="mono-label text-muted-foreground mt-4">
            Placeholders shown intentionally. We will publish validated metrics after the
            first cluster reaches a stable operating baseline.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- EXPANSION ---------- */

function Expansion() {
  const phases = [
    { n: "Phase 1", title: "One city. Limited SKUs. Small pilot cluster.", status: "Current" },
    { n: "Phase 2", title: "Prove repeat purchase and unit economics.", status: "Next" },
    { n: "Phase 3", title: "Expand dense local clusters.", status: "Planned" },
    { n: "Phase 4", title: "Introduce selected institutional & partner points.", status: "Planned" },
    { n: "Phase 5", title: "Replicate city by city.", status: "Planned" },
  ];
  return (
    <section className="border-t border-hairline bg-secondary/40">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 lg:py-32">
        <div className="max-w-2xl mb-14">
          <div className="eyebrow mb-6">10 · Discipline</div>
          <h2 className="display-xl text-4xl lg:text-5xl text-balance">
            Our expansion discipline.
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mt-6">
            We are not chasing a nationwide rollout. Density first, unit economics second,
            replication third.
          </p>
        </div>
        <ol className="grid gap-px bg-hairline border-y border-hairline">
          {phases.map((p, i) => {
            const active = i === 0;
            return (
              <li
                key={p.n}
                className="bg-background grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-6 px-6 py-6 lg:py-8"
              >
                <span className={`mono-label shrink-0 ${active ? "text-accent" : "text-muted-foreground"}`}>{p.n}</span>
                <span className="text-base lg:text-lg font-medium tracking-tight">{p.title}</span>
                <span className={`mono-label shrink-0 ${active ? "text-accent" : "text-muted-foreground"}`}>
                  {p.status}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ---------- FOUNDERS ---------- */

function Founders() {
  return (
    <section className="mx-auto max-w-[1400px] px-6 lg:px-10 py-24 lg:py-32">
      <div className="grid gap-16 lg:grid-cols-12 items-start">
        <div className="lg:col-span-5">
          <div className="eyebrow mb-6">11 · Team</div>
          <h2 className="display-xl text-4xl lg:text-5xl text-balance">
            Building for the moments{" "}
            <span className="italic font-serif font-normal">between destinations.</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mt-6 max-w-[48ch]">
            The founding observation: Indian consumers increasingly move through dense
            urban environments where food choices remain fragmented between waiting,
            delivery and compromise. T2T is our response to that middle ground.
          </p>
        </div>
        <figure className="lg:col-span-7 relative w-full aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={foundersImage.url}
            alt="Portrait of the T2T founding team."
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8 bg-gradient-to-t from-black/60 to-transparent">
            <div className="mono-label text-white/80">Founders · T2T</div>
            <div className="mono-label text-white/60 mt-1">Today → Tomorrow</div>
          </div>
        </figure>
      </div>
    </section>
  );
}

/* ---------- FINAL CTA ---------- */

function FinalCTA() {
  return (
    <section className="border-t border-hairline bg-foreground text-background">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-28 lg:py-40">
        <div className="max-w-4xl">
          <div className="mono-label text-background/50 mb-8">12 · Next</div>
          <h2 className="display-xl text-5xl sm:text-7xl lg:text-[104px] text-balance">
            The next meal should{" "}
            <span className="italic font-serif font-normal text-background/70">
              already be there.
            </span>
          </h2>
        </div>
        <div className="mt-16 grid gap-px bg-white/10 sm:grid-cols-3 border border-white/10">
          <CTATile
            label="For consumers"
            title="Join the pilot waitlist"
            body="Be the first to hear when a T2T station opens near you."
            href="/contact"
          />
          <CTATile
            label="For locations"
            title="Become a location partner"
            body="Bring instant fresh food access to your community."
            href="/partners"
          />
          <CTATile
            label="For everyone else"
            title="Talk to the team"
            body="Investors, media, prospective hires, food safety authorities."
            href="/contact"
          />
        </div>
      </div>
    </section>
  );
}

function CTATile({ label, title, body, href }: { label: string; title: string; body: string; href: string }) {
  return (
    <Link
      to={href}
      className="group bg-foreground p-8 lg:p-10 flex flex-col justify-between min-h-[220px] transition-colors hover:bg-foreground/90"
    >
      <div>
        <div className="mono-label text-accent mb-4">{label}</div>
        <div className="text-2xl font-medium tracking-tight text-background">{title}</div>
        <p className="text-sm text-background/60 mt-3 max-w-[36ch] leading-relaxed">{body}</p>
      </div>
      <span className="mono-label text-background/70 mt-8 inline-flex items-center gap-2 group-hover:text-background transition-colors">
        Continue →
      </span>
    </Link>
  );
}
