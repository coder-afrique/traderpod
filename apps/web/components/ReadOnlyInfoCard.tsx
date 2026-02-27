export default function ReadOnlyInfoCard() {
  return (
    <section className="surface-card mt-8 rounded-card border border-accentCyan/30 bg-cyan-950/20 p-6">
      <h3 className="text-[17px] font-bold tracking-[0.12em] text-accentCyan">100% Read-Only</h3>
      <p className="mt-3 text-[14px] leading-relaxed text-textMuted">
        Trader&apos;s Pod uses your investor password. It can see your trades but can never place, modify, or close any trade.
        Your account stays safe.
      </p>
    </section>
  );
}
