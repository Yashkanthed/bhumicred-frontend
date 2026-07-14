import { Reveal } from "../reveal";

const partners = [
  "MoEFCC", "ISRO Bhuvan", "NABARD", "ICRISAT", "TERI", "IIT Bombay", "UNDP India", "WWF",
  "Verra", "Gold Standard", "S&P Global", "MSCI ESG",
];

export function Partners() {
  return (
    <section className="relative border-y border-forest/10 bg-beige/40 py-24">
      <div className="mx-auto max-w-[1400px] px-6">
        <Reveal>
          <div className="text-center">
            <span className="text-eyebrow">In good company</span>
            <p className="mt-4 text-sm text-forest/60">
              Standards, ministries, universities and multilaterals working the same land.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-forest/10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {partners.map((p) => (
              <div
                key={p}
                className="grid h-24 place-items-center bg-ivory text-sm font-medium text-forest/70 transition-colors hover:bg-white hover:text-forest"
              >
                {p}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}