const items = [
  "Verra methodology",
  "Gold Standard aligned",
  "SEBI compliant",
  "UN SDG 13 · 15",
  "Sentinel-2 MRV",
  "ISRO Bhuvan data",
  "IPCC AR6 framework",
  "ISO 14064-2",
  "Article 6 ready",
];

export function Marquee() {
  return (
    <section className="relative overflow-hidden border-y border-forest/10 bg-beige/40 py-6">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...items, ...items].map((t, i) => (
          <div key={i} className="flex items-center gap-6 px-8 text-eyebrow text-forest/70">
            <span>{t}</span>
            <span className="h-1 w-1 rounded-full bg-leaf" />
          </div>
        ))}
      </div>
    </section>
  );
}