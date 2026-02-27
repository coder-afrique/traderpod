export default function AccentIllustration({ label }: { label: string }) {
  return (
    <div className="surface-card illustration-wrap p-4">
      <div className="relative z-10 flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-textMuted">{label}</p>
        <span className="rounded-pill bg-accentCyan/12 px-2 py-1 text-[10px] font-bold text-accentCyan">LIVE</span>
      </div>
      <svg viewBox="0 0 320 120" className="relative z-10 mt-3 h-[90px] w-full">
        <path d="M5 90 C 65 40, 110 95, 170 62 C 220 35, 260 75, 315 28" fill="none" stroke="var(--accent-cyan)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="313" cy="28" r="5" fill="var(--accent-cyan)" />
      </svg>
    </div>
  );
}
