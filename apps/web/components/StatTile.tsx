export default function StatTile({ label, value, tone }: { label: string; value: string | number; tone?: "cyan" | "violet" | "amber" | "red" }) {
  const toneClass =
    tone === "violet" ? "text-accentBlue" : tone === "amber" ? "text-alertAmber" : tone === "red" ? "text-alertRed" : "text-accentCyan";

  return (
    <div className="surface-card rounded-card flex min-h-[126px] flex-col justify-center px-5 py-4">
      <div className={`text-[42px] font-semibold leading-none ${toneClass}`}>{value}</div>
      <div className="mt-2 text-[14px] leading-tight text-textMuted">{label}</div>
    </div>
  );
}
