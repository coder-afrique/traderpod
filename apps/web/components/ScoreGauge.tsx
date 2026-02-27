export default function ScoreGauge({ score, label }: { score: number; label: string }) {
  const stroke = score >= 85 ? "var(--accent-cyan)" : score >= 60 ? "var(--accent-orange)" : "var(--alert-red)";
  const progress = Math.min(100, Math.max(0, score));
  const dash = 2 * Math.PI * 86;
  const offset = dash * (1 - progress / 100);

  return (
    <section className="mx-auto mt-2 w-full max-w-[320px] text-center">
      <div className="relative mx-auto flex h-[230px] w-[230px] items-center justify-center rounded-full bg-card md:h-[260px] md:w-[260px]">
        <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="86" stroke="color-mix(in srgb, var(--text-muted) 26%, transparent)" strokeWidth="8" fill="none" />
          <circle
            cx="110"
            cy="110"
            r="86"
            stroke={stroke}
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={dash}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="z-10">
          <div className="text-[60px] font-semibold leading-none text-textPrimary md:text-[74px]">{score}</div>
          <div className="mt-1 text-[13px] font-medium tracking-[0.12em] text-textMuted md:text-[18px]">{label.toUpperCase()}</div>
        </div>
      </div>
      <div className="mt-4 text-[12px] tracking-[0.22em] text-textMuted md:text-[16px]">DISCIPLINE SCORE</div>
    </section>
  );
}
