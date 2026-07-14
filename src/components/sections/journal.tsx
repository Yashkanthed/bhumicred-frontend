import { Reveal, SplitHeading } from "../reveal";
import { ArrowUpRight } from "lucide-react";

const posts = [
  {
    tag: "Field Notes",
    date: "March 2026",
    title: "What a satellite hears when a forest is finally quiet.",
    read: "8 min",
  },
  {
    tag: "Methodology",
    date: "February 2026",
    title: "Why our MRV rejects 12% of trees on purpose.",
    read: "6 min",
  },
  {
    tag: "Policy",
    date: "January 2026",
    title: "Article 6 and the coming great correction of carbon.",
    read: "11 min",
  },
];

export function Journal() {
  return (
    <section id="journal" className="relative mx-auto max-w-[1400px] px-6 py-32 md:py-48">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <span className="text-eyebrow">The Canopy · Journal</span>
          <SplitHeading
            text="Slow writing about a fast planet."
            className="text-display mt-6 max-w-[18ch] text-4xl leading-[1.05] text-forest md:text-6xl"
          />
        </div>
        <a href="#" className="group inline-flex items-center gap-2 text-sm text-forest hover:text-leaf">
          Read the journal
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
      <div className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-forest/10 md:grid-cols-3">
        {posts.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <a href="#" className="group flex h-full flex-col justify-between bg-ivory p-8 transition-colors hover:bg-white md:p-10">
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-forest/50">
                  <span>{p.tag}</span>
                  <span>{p.date}</span>
                </div>
                <div className="text-display mt-16 text-2xl leading-snug text-forest md:text-3xl">
                  {p.title}
                </div>
              </div>
              <div className="mt-10 flex items-center justify-between border-t border-forest/10 pt-6 text-xs uppercase tracking-widest text-forest/50">
                <span>{p.read} read</span>
                <ArrowUpRight className="h-4 w-4 text-forest transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}