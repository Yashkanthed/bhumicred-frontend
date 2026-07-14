import { Reveal, SplitHeading } from "../reveal";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ to, decimals = 0, prefix = "", suffix = "" }: { to: number; decimals?: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1800;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {prefix}
      {val.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

export function Impact() {
  return (
    <section className="relative mx-auto max-w-[1400px] px-6 py-32 md:py-48">
      <div className="max-w-3xl">
        <span className="text-eyebrow">Impact in motion</span>
        <SplitHeading
          text="The receipts of a warmer world, cooling."
          className="text-display mt-8 max-w-[18ch] text-4xl leading-[1.05] text-forest md:text-6xl"
        />
      </div>

      <div className="mt-20 grid gap-px overflow-hidden rounded-3xl bg-forest/10 md:grid-cols-2 lg:grid-cols-4">
        {[
          { to: 1284502, l: "Trees verified", pre: "" },
          { to: 48912, l: "Farmer households", pre: "" },
          { to: 384000, l: "Tonnes CO₂ sequestered", pre: "" },
          { to: 14.6, l: "Million USD returned to villages", pre: "$", dec: 1 },
        ].map((s, i) => (
          <Reveal key={s.l} delay={i * 0.06}>
            <div className="h-full bg-ivory p-10">
              <div className="text-display text-4xl text-forest md:text-6xl">
                <Counter to={s.to} prefix={s.pre} decimals={s.dec ?? 0} suffix={s.pre === "$" ? "M" : ""} />
              </div>
              <div className="mt-6 border-t border-forest/15 pt-6 text-sm text-forest/70">{s.l}</div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.3}>
        <div className="mt-16 grid gap-6 rounded-3xl bg-forest p-10 text-ivory md:grid-cols-[1fr_2fr] md:p-14">
          <div>
            <div className="text-eyebrow text-ivory/70">SDG alignment</div>
            <div className="text-display mt-4 text-3xl md:text-4xl">
              Nine goals. One quiet operating system.
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm text-ivory/80 md:grid-cols-5">
            {["01 · Poverty", "02 · Zero Hunger", "05 · Gender", "08 · Work", "12 · Consumption", "13 · Climate", "15 · Land", "17 · Partners", "10 · Equality"].map((g) => (
              <motion.div
                key={g}
                whileHover={{ y: -3 }}
                className="rounded-2xl border border-ivory/15 bg-ivory/[0.04] px-4 py-3 text-center font-mono text-[10px] uppercase tracking-widest"
              >
                {g}
              </motion.div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}