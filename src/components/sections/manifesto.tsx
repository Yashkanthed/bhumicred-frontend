import { Reveal, SplitHeading } from "../reveal";
import treeSolitary from "@/assets/tree-solitary.jpg";

export function Manifesto() {
  return (
    <section id="story" className="relative mx-auto max-w-[1400px] px-6 py-32 md:py-48">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <span className="text-eyebrow">A quiet manifesto</span>
          <div className="mt-8 overflow-hidden rounded-3xl">
            <img
              src={treeSolitary}
              alt="A solitary tree standing in morning mist"
              className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] hover:scale-105"
              width={1600}
              height={1800}
              loading="lazy"
            />
          </div>
          <p className="mt-6 max-w-md text-sm text-forest/60">
            "The best time to plant a tree was twenty years ago. The second best time is when the
            world finally learns to count them."
          </p>
        </Reveal>

        <div>
        <SplitHeading
          text="Built by farmers' children. For every farmer's future."
          className="text-display max-w-[18ch] text-4xl leading-[1.05] text-forest md:text-6xl"
        />
          <Reveal delay={0.2}>
            <div className="mt-12 space-y-8 text-lg leading-relaxed text-forest/75">
            <p>
              Our core team grew up in middle-class farming families. We watched our parents
              measure the year in monsoons, in mandi prices, in the quiet arithmetic of land
              and labour. We know — in our bones — the value of an acre and the weight of a
              farmer's day.
            </p>
            <p className="text-forest">
              <span className="italic text-leaf">BHUMICRED is not a carbon company.</span> We are
              a carbon credit and tree insurance <em>aggregator</em> — the infrastructure layer
              that onboards farmers, generates verified credits in partnership with proven tech
              companies, and takes those credits to marketplaces and industry buyers.
            </p>
            <p>
              Farmers get a second income from the trees and soil already on their land.
              Insurance protects the asset. Soil measurement proves the yield. And through our
              partnership with the Green India Mission, every acre we onboard becomes part of a
              national ledger of living carbon.
            </p>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-16 grid grid-cols-2 gap-8 border-t border-forest/15 pt-10 md:grid-cols-4">
              {[
              { k: "Mission", v: "Onboard every Indian farmer to the carbon economy." },
              { k: "Model", v: "Aggregator. Not a carbon company. Infrastructure for both sides." },
              { k: "Method", v: "Tree insurance + soil MRV + tech partners + industry buyers." },
              { k: "Promise", v: "Farmers earn first. Land stays theirs. Always." },
              ].map((c) => (
                <div key={c.k}>
                  <div className="text-eyebrow">{c.k}</div>
                  <div className="mt-3 text-sm leading-relaxed text-forest/80">{c.v}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}