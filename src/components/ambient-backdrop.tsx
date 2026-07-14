export function AmbientBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "var(--gradient-sun)" }} />
      <div className="absolute -left-1/4 top-1/3 h-[60vh] w-[60vh] rounded-full bg-[color:var(--leaf)]/10 blur-3xl animate-float-slow" />
      <div className="absolute right-[-10%] top-[10%] h-[45vh] w-[45vh] rounded-full bg-[color:var(--gold)]/20 blur-3xl animate-sun" />
      <div className="absolute bottom-[-10%] left-[30%] h-[50vh] w-[50vh] rounded-full bg-[color:var(--moss)]/10 blur-3xl animate-float-slow" style={{ animationDelay: "-6s" }} />
      {/* Drifting leaves */}
      <svg className="absolute inset-0 h-full w-full opacity-30">
        <defs>
          <symbol id="leaf" viewBox="0 0 24 24">
            <path d="M12 2c5 3 8 8 8 13-6 0-10-4-10-9-2 3-6 5-8 4 1-4 4-8 10-8z" fill="currentColor" />
          </symbol>
        </defs>
        <g className="text-[color:var(--leaf)] animate-drift">
          <use href="#leaf" x="-40" y="120" width="18" height="18" />
          <use href="#leaf" x="-140" y="320" width="12" height="12" opacity="0.7" />
          <use href="#leaf" x="-220" y="620" width="16" height="16" opacity="0.5" />
        </g>
        <g className="text-[color:var(--moss)] animate-drift" style={{ animationDuration: "58s", animationDelay: "-14s" }}>
          <use href="#leaf" x="-80" y="220" width="14" height="14" />
          <use href="#leaf" x="-260" y="480" width="20" height="20" opacity="0.6" />
        </g>
      </svg>
    </div>
  );
}