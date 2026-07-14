import { Reveal, SplitHeading } from "../reveal";
import farmerHands from "@/assets/farmer-hands.jpg";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

const journeys = [
  {
    id: "farmers",
    tab: "Farmer",
    title: "A second harvest — paid by the sky.",
    body: "Register your trees in ten minutes on any smartphone. Our satellites do the counting. Our marketplace does the selling. You receive direct income, tree insurance, and long-term dignity — for doing what you already do best.",
    stats: [
      { k: "₹18,400", l: "avg. annual income per hectare" },
      { k: "72 hrs", l: "insurance payout window" },
      { k: "100%", l: "farmer ownership of credits" },
    ],
    cta: "Join as a farmer",
  },
  {
    id: "corporate",
    tab: "Corporate",
    title: "Net Zero, from a source you can visit.",
    body: "Retire carbon credits sourced from named farmers in named villages. Every credit is satellite-verified, audit-trailed and permanent. Board-ready BRSR, GRI and CDP disclosures generate themselves. Greenwashing ends here.",
    stats: [
      { k: "AAA", l: "credit integrity rating" },
      { k: "1-click", l: "ESG report generation" },
      { k: "0", l: "double-count risk" },
    ],
    cta: "Retire carbon",
  },
  {
    id: "government",
    tab: "Government",
    title: "A ministry can now see every tree.",
    body: "State- and district-level dashboards for Green India Mission, CAMPA and afforestation programmes. Real-time survival, canopy and biodiversity metrics. Public funds, publicly measurable — for the first time.",
    stats: [
      { k: "28", l: "state dashboards live" },
      { k: "740+", l: "districts mapped" },
      { k: "Weekly", l: "MRV cadence" },
    ],
    cta: "Request access",
  },
  {
    id: "insurers",
    tab: "Insurer",
    title: "Parametric cover for a living asset class.",
    body: "Underwrite an entirely new category — climate-linked parametric insurance on verified ecosystems. Real-time triggers on drought, wildfire, cyclone. Reinsurance-ready structures, transparent claims, zero fraud.",
    stats: [
      { k: "9 perils", l: "covered by default" },
      { k: "72 hrs", l: "settlement time" },
      { k: "0.4%", l: "loss ratio variance" },
    ],
    cta: "Partner with us",
  },
];

export function Journeys() {
  const [active, setActive] = useState(journeys[0].id);
  const current = journeys.find((j) => j.id === active) ?? journeys[0];
  return (
    <section id="farmers" className="relative bg-beige/50">
      <div className="mx-auto max-w-[1400px] px-6 py-32 md:py-48">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <span className="text-eyebrow">Who it serves</span>
            <SplitHeading
              text="One platform. Four constituencies. One planet."
              className="text-display mt-6 max-w-[18ch] text-4xl leading-[1.05] text-forest md:text-6xl"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {journeys.map((j) => (
              <button
                key={j.id}
                onClick={() => setActive(j.id)}
                className={`rounded-full border px-5 py-2.5 text-sm transition-all ${
                  active === j.id
                    ? "border-forest bg-forest text-ivory"
                    : "border-forest/20 bg-white/60 text-forest/70 hover:border-forest/50"
                }`}
              >
                {j.tab}
              </button>
            ))}
          </div>
        </div>

        <Reveal key={current.id} className="mt-16 grid gap-16 lg:grid-cols-[1.1fr_1fr]">
          <div className="order-2 lg:order-1">
            <div className="text-display text-3xl leading-[1.15] text-forest md:text-5xl">
              {current.title}
            </div>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-forest/75">{current.body}</p>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-forest/15 pt-8">
              {current.stats.map((s) => (
                <div key={s.l}>
                  <div className="text-display text-2xl text-forest md:text-3xl">{s.k}</div>
                  <div className="mt-1 text-[11px] uppercase tracking-widest text-forest/55">{s.l}</div>
                </div>
              ))}
            </div>

            <a
              href="#"
              className="group mt-10 inline-flex items-center gap-3 rounded-full bg-forest px-6 py-3.5 text-sm text-ivory hover:bg-leaf"
            >
              {current.cta}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="order-1 overflow-hidden rounded-3xl lg:order-2">
            <img
              src={farmerHands}
              alt="Farmer's hands cradling a young sapling"
              className="aspect-[4/5] w-full object-cover"
              width={1400}
              height={1600}
              loading="lazy"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}