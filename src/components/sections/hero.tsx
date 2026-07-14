import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, Play } from "lucide-react";
import heroForest from "@/assets/hero-forest.jpg";
import { SplitHeading } from "../reveal";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden">
      {/* Cinematic backplate */}
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={heroForest}
          alt="Sunlight breaking through an ancient forest canopy at dawn"
          className="h-full w-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-ivory via-ivory/10 to-ivory/70" />
      </motion.div>

      {/* Sun */}
      <div className="pointer-events-none absolute right-[8%] top-[18%] h-64 w-64 rounded-full bg-gold/40 blur-3xl animate-sun" />

      {/* Content */}
      <motion.div style={{ opacity: fade }} className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-6 pb-24 pt-40 md:pt-48">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
          className="flex items-center gap-3 text-eyebrow text-forest/80"
        >
          <span className="h-px w-10 bg-forest/50" />
          Chapter 001 · India's Climate Intelligence Platform
        </motion.div>

        <SplitHeading
          text="Every farmer, a climate asset owner."
          className="text-display mt-8 max-w-[16ch] text-[clamp(3rem,9vw,9rem)] font-light text-forest"
          delay={0.15}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.9 }}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-forest/75 md:text-xl"
        >
          BHUMICRED is India's carbon credit infrastructure and tree insurance platform. We
          onboard farmers, aggregate their green assets, and connect them to industry buyers —
          so every tree, every acre and every hour of hard work earns a second income.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.15 }}
          className="mt-12 flex flex-wrap items-center gap-4"
        >
          <a
            href="#platform"
            className="group inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-sm text-ivory transition-all hover:bg-leaf hover:shadow-[var(--shadow-glow)]"
          >
            Explore the Platform
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-ivory transition-all group-hover:w-6 group-hover:bg-gold" />
          </a>
          <a
            href="#story"
            className="group inline-flex items-center gap-3 rounded-full border border-forest/25 bg-white/40 px-6 py-4 text-sm text-forest backdrop-blur-md transition-colors hover:border-forest/50"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-forest text-ivory transition-transform group-hover:scale-110">
              <Play className="h-3.5 w-3.5 fill-current" />
            </span>
            Watch the film · 2:14
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.4 }}
          className="mt-16 grid max-w-3xl grid-cols-3 divide-x divide-forest/15 border-t border-forest/15 pt-6"
        >
          {[
            { k: "1.2M+", l: "Trees verified" },
            { k: "48,900", l: "Farmer households" },
            { k: "$14.6M", l: "Carbon value unlocked" },
          ].map((s) => (
            <div key={s.l} className="px-6 first:pl-0">
              <div className="text-display text-2xl text-forest md:text-3xl">{s.k}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-forest/60">{s.l}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-forest/70"
      >
        <div className="flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.35em]">
          Scroll
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}