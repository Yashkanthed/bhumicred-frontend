import { Reveal, SplitHeading } from "../reveal";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

const orders = [
  { proj: "Nilgiris Shola Restoration", state: "TN", price: 42.5, vol: "12,400", tone: "up" },
  { proj: "Bundelkhand Agroforestry", state: "UP", price: 38.2, vol: "8,900", tone: "up" },
  { proj: "Sundarbans Mangrove", state: "WB", price: 61.0, vol: "3,200", tone: "up" },
  { proj: "Western Ghats Rewilding", state: "KA", price: 55.8, vol: "6,750", tone: "up" },
  { proj: "Aravalli Reforestation", state: "RJ", price: 34.1, vol: "9,150", tone: "up" },
];

export function Marketplace() {
  return (
    <section id="marketplace" className="relative mx-auto max-w-[1400px] px-6 py-32 md:py-48">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <span className="text-eyebrow">The marketplace</span>
          <SplitHeading
            text="A stock market for the living Earth."
            className="text-display mt-8 max-w-[14ch] text-4xl leading-[1.05] text-forest md:text-6xl"
          />
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-forest/75">
              Verified carbon credits, priced transparently. Institutional buyers meet named
              farmers. Order books, price discovery and settlement — engineered with the rigour
              of a global exchange, and the soul of a rural cooperative.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 space-y-4">
              {[
                "Verified retirement certificates, on-chain",
                "T+1 settlement in INR, USD, EUR",
                "Full lineage from satellite to certificate",
                "Public price discovery, private negotiation",
              ].map((t) => (
                <div key={t} className="flex items-center gap-3 text-sm text-forest/80">
                  <span className="h-1 w-6 bg-leaf" />
                  {t}
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Trading panel */}
        <Reveal delay={0.15}>
          <div className="overflow-hidden rounded-3xl border border-forest/10 bg-white shadow-[var(--shadow-elev)]">
            <div className="flex items-center justify-between border-b border-forest/10 bg-beige/40 px-6 py-4">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-leaf animate-sun" />
                <span className="font-mono text-xs uppercase tracking-widest text-forest/70">
                  Live order book · BHU-CO2 Spot
                </span>
              </div>
              <div className="text-right">
                <div className="text-display text-2xl text-forest">₹46.20</div>
                <div className="flex items-center justify-end gap-1 text-xs text-leaf">
                  <TrendingUp className="h-3 w-3" /> +4.2% · 24h
                </div>
              </div>
            </div>

            <div className="grid grid-cols-[1fr_60px_100px_90px] gap-4 border-b border-forest/10 px-6 py-3 font-mono text-[10px] uppercase tracking-widest text-forest/50">
              <div>Project</div>
              <div>State</div>
              <div className="text-right">Price ₹/t</div>
              <div className="text-right">Volume</div>
            </div>

            <div className="divide-y divide-forest/5">
              {orders.map((o, i) => (
                <motion.div
                  key={o.proj}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}
                  className="group grid grid-cols-[1fr_60px_100px_90px] items-center gap-4 px-6 py-4 text-sm transition-colors hover:bg-beige/30"
                >
                  <div className="text-forest">{o.proj}</div>
                  <div className="font-mono text-xs text-forest/60">{o.state}</div>
                  <div className="text-right font-mono text-forest">{o.price.toFixed(2)}</div>
                  <div className="text-right font-mono text-forest/70">{o.vol}</div>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-px bg-forest/10">
              <button className="bg-white px-6 py-4 text-sm text-forest transition-colors hover:bg-beige/50">
                View full book
              </button>
              <button className="bg-forest px-6 py-4 text-sm text-ivory transition-colors hover:bg-leaf">
                Place a bid
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}