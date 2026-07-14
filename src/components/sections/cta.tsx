import { Reveal, SplitHeading } from "../reveal";
import { ArrowUpRight } from "lucide-react";
import heroForest from "@/assets/hero-forest.jpg";

export function CTA() {
  return (
    <section className="relative mx-auto max-w-[1400px] px-6 py-32 md:py-48">
      <div className="relative overflow-hidden rounded-[36px]">
        <img
          src={heroForest}
          alt="Forest sunrise"
          className="absolute inset-0 h-full w-full scale-110 object-cover"
          width={1920}
          height={1280}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-forest/95 via-forest/70 to-forest/40" />
        <div className="relative px-8 py-24 text-ivory md:px-20 md:py-40">
          <span className="text-eyebrow text-ivory/70">One last thing</span>
          <SplitHeading
            text="Plant one tree with us. Watch a planet begin to breathe."
            className="text-display mt-8 max-w-[18ch] text-4xl leading-[1.02] md:text-7xl"
          />
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ivory/80">
              Whether you have one hectare or one billion in ESG budget — BHUMICRED starts the same
              way. A conversation. A field visit. A first verified tree.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-12 flex flex-wrap items-center gap-4">
              <a
                href="#"
                className="group inline-flex items-center gap-3 rounded-full bg-ivory px-7 py-4 text-sm text-forest hover:bg-gold"
              >
                Start with BHUMICRED
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href="#"
                className="group inline-flex items-center gap-3 rounded-full border border-ivory/40 px-6 py-4 text-sm text-ivory hover:border-ivory"
              >
                Talk to our team
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}