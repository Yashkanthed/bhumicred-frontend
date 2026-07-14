import { Reveal, SplitHeading } from "../reveal";
import earthSat from "@/assets/earth-satellite.jpg";
import { motion } from "framer-motion";

export function Intelligence() {
  return (
    <section id="intelligence" className="relative overflow-hidden bg-forest text-ivory">
      <img
        src={earthSat}
        alt="Satellite view of green farmland from orbit"
        className="absolute inset-0 h-full w-full object-cover opacity-40"
        width={1800}
        height={1400}
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-forest/95 via-forest/70 to-forest" />

      <div className="relative mx-auto max-w-[1400px] px-6 py-32 md:py-48">
        <div className="max-w-3xl">
          <span className="text-eyebrow text-ivory/70">Climate Intelligence</span>
          <SplitHeading
            text="We turned the sky into an auditor."
            className="text-display mt-8 text-4xl leading-[1.05] text-ivory md:text-7xl"
          />
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ivory/75">
              Weekly Sentinel-2 passes. Multispectral analysis. Canopy density, NDVI, soil moisture
              and above-ground biomass — computed for every registered hectare, every week, forever.
              This is what integrity looks like at planetary scale.
            </p>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {[
            { k: "10 m", l: "Sentinel-2 spatial resolution", n: "01" },
            { k: "7 days", l: "Revisit cadence over every hectare", n: "02" },
            { k: "96.4%", l: "AI verification accuracy vs. field audit", n: "03" },
          ].map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.9 }}
              className="rounded-3xl border border-ivory/15 bg-ivory/[0.04] p-10 backdrop-blur-md"
            >
              <div className="font-mono text-xs text-gold">/ {s.n}</div>
              <div className="text-display mt-6 text-5xl text-ivory">{s.k}</div>
              <div className="mt-4 text-sm leading-relaxed text-ivory/70">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}