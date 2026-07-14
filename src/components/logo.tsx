export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden>
        <circle cx="16" cy="16" r="15" stroke="currentColor" strokeWidth="1" opacity="0.35" />
        <path
          d="M16 5c4.5 3 7 7 7 11.5 0 3.6-3 6.5-7 6.5s-7-2.9-7-6.5C9 12 11.5 8 16 5z"
          fill="currentColor"
        />
        <path d="M16 12v14" stroke="var(--ivory)" strokeWidth="1" opacity="0.7" />
      </svg>
      <div className="leading-none">
        <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-forest/60">Climate Intelligence</div>
        <div className="text-display text-lg font-medium tracking-tight text-forest">BHUMICRED</div>
      </div>
    </div>
  );
}