import { Reveal, SplitHeading } from "../reveal";
import { Satellite, Sprout, ShieldCheck, LineChart, Store, Brain, Globe2 } from "lucide-react";
import leavesMacro from "@/assets/leaves-macro.jpg";

const pillars = [
  { icon: Sprout, name: "Farmer Onboarding", desc: "Ten-minute registration on any smartphone. Land, trees and Aadhaar-linked bank account — all in one." },
  { icon: ShieldCheck, name: "Tree Insurance", desc: "Our flagship shield. Parametric cover against fire, drought, cyclone and pest loss. Payout in 72 hours." },
  { icon: Satellite, name: "Soil & Canopy MRV", desc: "Soil carbon sampling on the ground, satellite MRV overhead — the twin proofs behind every credit." },
  { icon: Brain, name: "Tech Partnerships", desc: "We aggregate; leading verification, remote-sensing and registry partners supply the science stack." },
  { icon: Store, name: "Carbon Marketplace", desc: "Institutional-grade order book connecting aggregated farmer credits to industry buyers, transparently." },
  { icon: LineChart, name: "Green India Support", desc: "Data, dashboards and district reports built for the Green India Mission and state forest departments." },
  { icon: Globe2, name: "ESG Reporting", desc: "Board-ready disclosures for corporate buyers. GRI, TCFD, BRSR, ISSB and CSRD, out of the box." },
];

export function Platform() {
  return (
    <section id="platform" className="relative mx-auto max-w-[1400px] px-6 py-32 md:py-48">
      <div className="grid gap-16 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <span className="text-eyebrow">The platform</span>
          <SplitHeading
            text="The aggregator layer between farmers, tech and buyers."
            className="text-display mt-8 max-w-[16ch] text-4xl leading-[1.05] text-forest md:text-6xl"
          />
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-forest/75">
              BHUMICRED is a carbon credit and tree insurance <em>aggregator</em>. We don't sell
              a single product — we assemble the missing infrastructure: onboarding farmers,
              partnering with best-in-class tech companies for verification, and delivering
              credits to marketplaces, industry buyers and Green India Mission programmes.
            </p>
          </Reveal>
        </div>
        <Reveal className="relative overflow-hidden rounded-3xl">
          <img
            src={leavesMacro}
            alt="Macro image of a dewdrop on a leaf"
            className="h-full w-full object-cover"
            width={1600}
            height={1200}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8 text-ivory">
            <div className="text-eyebrow text-ivory/70">Living Ledger™</div>
            <div className="text-display mt-2 text-2xl md:text-3xl">
              Every leaf is a line item.
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-20 grid gap-px overflow-hidden rounded-3xl bg-forest/10 md:grid-cols-2 lg:grid-cols-3">
        {pillars.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.05}>
            <div className="group relative h-full bg-ivory p-8 transition-colors hover:bg-white md:p-10">
              <div className="flex items-center justify-between">
                <p.icon className="h-6 w-6 text-leaf transition-transform duration-500 group-hover:scale-110 group-hover:text-forest" strokeWidth={1.4} />
                <span className="font-mono text-[10px] uppercase tracking-widest text-forest/40">
                  0{i + 1}
                </span>
              </div>
              <div className="text-display mt-10 text-2xl text-forest">{p.name}</div>
              <div className="mt-3 text-sm leading-relaxed text-forest/70">{p.desc}</div>
              <div className="mt-8 h-px w-full origin-left scale-x-0 bg-forest transition-transform duration-700 group-hover:scale-x-100" />
            </div>
          </Reveal>
        ))}
        <div className="grid place-items-center bg-forest p-10 text-ivory">
          <div className="text-center">
            <div className="text-eyebrow text-ivory/70">Coming 2027</div>
            <div className="text-display mt-3 text-2xl">Biodiversity Credits</div>
          </div>
        </div>
      </div>
    </section>
  );
}