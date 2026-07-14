import { Link } from "@tanstack/react-router";
import { type ReactNode } from "react";
import { Logo } from "./logo";
import { ArrowUpRight, Leaf, Mail } from "lucide-react";

const nav = [
  { label: "Platform", href: "/#platform" },
  { label: "For Farmers", href: "/#farmers" },
  { label: "For Corporates", href: "/#corporate" },
  { label: "Marketplace", href: "/#marketplace" },
  { label: "Intelligence", href: "/#intelligence" },
  { label: "Journal", href: "/#journal" },
];

export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <TopBar />
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

function TopBar() {
  return (
    <div className="border-b border-forest/10 bg-forest text-ivory/90">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-6 py-2 font-mono text-[11px] uppercase tracking-[0.22em]">
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-moss animate-sun" />
          Live · Verifying <span className="text-gold">1,284,502</span> trees across 14 states
        </span>
        <span className="hidden md:inline">SEBI · Verra · Gold Standard aligned MRV</span>
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-ivory/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-6 py-5">
        <Link to="/" className="text-forest">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="group relative text-sm text-forest/70 transition-colors hover:text-forest"
            >
              {n.label}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-forest transition-transform duration-500 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#login"
            className="hidden text-sm text-forest/70 transition-colors hover:text-forest md:inline"
          >
            Sign in
          </a>
          <a
            href="#register"
            className="group inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2.5 text-sm text-ivory transition-all hover:bg-leaf hover:shadow-[var(--shadow-glow)]"
          >
            Register a tree
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  const cols = [
    { title: "Platform", links: ["Tree Registration", "Carbon Marketplace", "Tree Insurance", "AI Monitoring", "Satellite MRV", "ESG Reporting"] },
    { title: "Solutions", links: ["Farmers", "Corporates", "Governments", "Insurers", "NGOs", "Investors"] },
    { title: "Intelligence", links: ["Climate Index", "State Dashboards", "Impact Reports", "Research", "Whitepapers"] },
    { title: "Company", links: ["About", "Mission", "Careers", "Press", "Partners", "Contact"] },
  ];
  return (
    <footer className="relative mt-32 border-t border-forest/10 bg-ivory grain">
      <div className="mx-auto max-w-[1400px] px-6 pb-10 pt-24">
        <div className="grid gap-16 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <span className="text-eyebrow">A living statement</span>
            <h3 className="mt-6 text-display text-4xl leading-[1.05] text-forest md:text-5xl">
              We are not planting trees. <br />
              <span className="italic text-leaf">We are planting a future.</span>
            </h3>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-10 flex max-w-md items-center gap-2 rounded-full border border-forest/15 bg-white/60 p-1.5 pl-5 backdrop-blur"
            >
              <Mail className="h-4 w-4 text-forest/60" />
              <input
                type="email"
                placeholder="your@planet.earth"
                className="w-full bg-transparent py-2 text-sm text-forest placeholder:text-forest/40 focus:outline-none"
              />
              <button className="rounded-full bg-forest px-4 py-2 text-xs uppercase tracking-widest text-ivory hover:bg-leaf">
                Subscribe
              </button>
            </form>
            <p className="mt-3 text-xs text-forest/50">
              The Canopy · Monthly dispatch on climate intelligence, carbon markets and green India.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {cols.map((c) => (
              <div key={c.title}>
                <div className="text-eyebrow text-forest/80">{c.title}</div>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-sm text-forest/70 transition-colors hover:text-leaf">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 flex flex-col gap-4 border-t border-forest/10 pt-8 text-xs text-forest/60 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Leaf className="h-4 w-4 text-leaf" />
            <span className="font-mono uppercase tracking-[0.2em]">© 2026 BHUMICRED · India</span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#" className="hover:text-forest">Privacy</a>
            <a href="#" className="hover:text-forest">Terms</a>
            <a href="#" className="hover:text-forest">MRV Methodology</a>
            <a href="#" className="hover:text-forest">Investor Relations</a>
          </div>
        </div>

        <div className="pointer-events-none mt-16 select-none overflow-hidden">
          <div className="text-display bg-gradient-to-b from-forest/25 to-forest/0 bg-clip-text text-[18vw] leading-[0.8] tracking-[-0.06em] text-transparent">
            BHUMICRED
          </div>
        </div>
      </div>
    </footer>
  );
}