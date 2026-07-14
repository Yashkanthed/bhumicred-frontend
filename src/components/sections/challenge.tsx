import { Reveal, SplitHeading } from "../reveal";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const stats = [
  { n: "1.5°C", l: "The last threshold. Already breached in 2024.", tone: "text-earth" },
  { n: "37 Gt", l: "Global CO₂ emissions per year. Still climbing.", tone: "text-earth" },
  { n: "2.4 B", l: "Trees India must add by 2030 to meet Net Zero pledges.", tone: "text-leaf" },
  { n: "$1.4T", l: "Global carbon market opportunity by 2030.", tone: "text-forest" },
];

export function Challenge() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <section className="relative overflow-hidden bg-forest text-ivory">
      <motion.div style={{ y }} className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute -right-40 top-20 h-[60vh] w-[60vh] rounded-full bg-leaf/60 blur-3xl" />
        <div className="absolute -left-40 bottom-0 h-[50vh] w-[50vh] rounded-full bg-gold/40 blur-3xl" />
      </motion.div>
      <div ref={ref} className="relative mx-auto max-w-[1400px] px-6 py-32 md:py-48">
        <div className="max-w-4xl">
          <span className="text-eyebrow text-ivory/70">The stakes</span>
          <SplitHeading
            text="The climate crisis is a measurement crisis."
            className="text-display mt-8 text-4xl leading-[1.05] text-ivory md:text-7xl"
          />
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ivory/70">
              You cannot price what you do not measure. You cannot protect what you cannot see.
              For half a century, humanity has traded oil in milliseconds — while forests, the
              planet's largest carbon reservoirs, have gone uncounted. We are here to end that.
            </p>
          </Reveal>
        </div>

        <div className="mt-24 grid gap-px overflow-hidden rounded-3xl bg-ivory/10 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <div className="h-full bg-forest p-8 md:p-10">
                <div className={`text-display text-5xl md:text-7xl ${s.tone === "text-earth" ? "text-gold" : s.tone === "text-leaf" ? "text-moss" : "text-ivory"}`}>
                  {s.n}
                </div>
                <div className="mt-6 border-t border-ivory/15 pt-6 text-sm leading-relaxed text-ivory/70">
                  {s.l}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}