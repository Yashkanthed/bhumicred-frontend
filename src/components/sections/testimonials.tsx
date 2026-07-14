import { Reveal, SplitHeading } from "../reveal";

const quotes = [
  {
    q: "For three generations we planted trees and hoped. BHUMICRED gave those trees a voice — and my family a second income.",
    a: "Meera Devi",
    r: "Farmer · Bundelkhand, UP",
  },
  {
    q: "This is the first credit programme that survives our internal audit without a single caveat. It sets a new bar for the industry.",
    a: "Rohan Kapoor",
    r: "Chief Sustainability Officer · Fortune 100 conglomerate",
  },
  {
    q: "For the first time, a state can see its own forests in near real time. It changes what governance means.",
    a: "Dr. A. Iyer, IAS",
    r: "Principal Secretary, Forests · Government of Tamil Nadu",
  },
];

export function Testimonials() {
  return (
    <section className="relative mx-auto max-w-[1400px] px-6 py-32 md:py-48">
      <div className="max-w-3xl">
        <span className="text-eyebrow">Voices in the field</span>
        <SplitHeading
          text="The people who stake their name on it."
          className="text-display mt-8 max-w-[16ch] text-4xl leading-[1.05] text-forest md:text-6xl"
        />
      </div>
      <div className="mt-16 grid gap-8 lg:grid-cols-3">
        {quotes.map((t, i) => (
          <Reveal key={t.a} delay={i * 0.1}>
            <figure className="flex h-full flex-col justify-between rounded-3xl border border-forest/10 bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-elev)]">
              <blockquote className="text-display text-2xl leading-snug text-forest">
                <span className="text-leaf">“</span>
                {t.q}
                <span className="text-leaf">”</span>
              </blockquote>
              <figcaption className="mt-10 border-t border-forest/10 pt-6">
                <div className="text-sm font-medium text-forest">{t.a}</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-forest/50">{t.r}</div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}