import { Reveal, SplitHeading } from "../reveal";
import { Plus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    q: "How does BHUMICRED verify a tree actually exists?",
    a: "Every registered tree is GPS-anchored on planting day, photo-verified by our field partners, then cross-checked weekly via Sentinel-2 satellite imagery and computer vision. Any anomaly triggers an on-ground audit within 14 days.",
  },
  {
    q: "How do farmers actually earn?",
    a: "Farmers receive 70% of the carbon credit revenue directly into their bank accounts. Payouts are triggered automatically when credits are issued (typically annually) and again when they retire in the marketplace.",
  },
  {
    q: "Is this a blockchain project?",
    a: "Only where it matters. Retirement certificates are anchored on-chain for immutable audit trails. Everything else runs on classical, boring, dependable infrastructure — because farmers don't need a wallet, they need a bank transfer.",
  },
  {
    q: "Which methodologies do you follow?",
    a: "We are aligned with Verra VCS, Gold Standard, ACR and Plan Vivo. Our internal MRV extends these with continuous satellite validation and biodiversity co-benefits — moving from annual audits to near-real-time integrity.",
  },
  {
    q: "Can corporates truly claim Net Zero using BHUMICRED credits?",
    a: "Yes — with rigour. Our credits are additional, permanent, verified, and never double-counted. They plug directly into BRSR, GRI, TCFD, ISSB and CDP disclosures with complete lineage.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative bg-beige/40">
      <div className="mx-auto max-w-[1400px] px-6 py-32 md:py-48">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <span className="text-eyebrow">Answers</span>
            <SplitHeading
              text="The questions we most want you to ask."
              className="text-display mt-6 max-w-[14ch] text-4xl leading-[1.05] text-forest md:text-5xl"
            />
          </div>
          <Reveal delay={0.15}>
            <div className="divide-y divide-forest/15 border-y border-forest/15">
              {faqs.map((f, i) => {
                const isOpen = open === i;
                return (
                  <button
                    key={f.q}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group grid w-full grid-cols-[1fr_auto] gap-6 py-8 text-left"
                  >
                    <div>
                      <div className="text-display text-xl text-forest md:text-2xl">{f.q}</div>
                      <div
                        className={`grid overflow-hidden text-forest/70 transition-all duration-500 ${
                          isOpen ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden text-base leading-relaxed">{f.a}</div>
                      </div>
                    </div>
                    <Plus
                      className={`mt-1 h-5 w-5 shrink-0 text-forest transition-transform duration-500 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}