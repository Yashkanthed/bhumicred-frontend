import { Reveal, SplitHeading } from "../reveal";

const milestones = [
  { year: "Today", title: "The Seed", body: "1.2M trees verified. 48K farmers. 14 states live. AAA-rated methodology." },
  { year: "2026", title: "The Sapling", body: "Launch of institutional carbon exchange. 5M trees. First sovereign green bond." },
  { year: "2027", title: "The Canopy", body: "Biodiversity credits. Reinsurance layer. Expansion into SE Asia and East Africa." },
  { year: "2028", title: "The Forest", body: "50M trees under management. Article 6 corresponding adjustments live." },
  { year: "2029", title: "The Watershed", body: "Water credits, blue carbon (mangrove) at scale, integrated soil carbon." },
  { year: "2030", title: "The Commons", body: "1B trees. India's largest verified forest. Blueprint open-sourced to the world." },
  { year: "2035", title: "The Planet", body: "A living, priced, protected biosphere. Net Zero, kept." },
];

export function Roadmap() {
  return (
    <section className="relative overflow-hidden bg-beige/40">
      <div className="mx-auto max-w-[1400px] px-6 py-32 md:py-48">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <span className="text-eyebrow">The long horizon</span>
            <SplitHeading
              text="Ten quiet years. One louder Earth."
              className="text-display mt-6 max-w-[18ch] text-4xl leading-[1.05] text-forest md:text-6xl"
            />
          </div>
          <p className="max-w-md text-sm text-forest/60">
            We measure ourselves in decades — because forests do. Below, the milestones we intend to
            keep. Publicly. Verifiably. Without a single asterisk.
          </p>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-20 -mx-6 overflow-x-auto px-6 pb-6">
            <div className="relative flex min-w-max gap-6">
              {/* connector line */}
              <div className="absolute left-6 right-6 top-[38px] h-px bg-forest/20" />
              {milestones.map((m, i) => (
                <div key={m.year} className="relative w-[260px] shrink-0">
                  <div className="relative flex items-center gap-3">
                    <div className="grid h-6 w-6 place-items-center rounded-full border border-forest bg-ivory">
                      <div className={`h-2 w-2 rounded-full ${i === 0 ? "bg-leaf animate-sun" : "bg-forest/50"}`} />
                    </div>
                    <div className="font-mono text-xs uppercase tracking-[0.25em] text-forest/60">
                      {m.year}
                    </div>
                  </div>
                  <div className="mt-8 rounded-2xl border border-forest/10 bg-white p-6 transition-colors hover:border-forest/40">
                    <div className="text-display text-2xl text-forest">{m.title}</div>
                    <div className="mt-3 text-sm leading-relaxed text-forest/70">{m.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}