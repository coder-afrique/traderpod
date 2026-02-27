export default function LiveBadge({ live }: { live: boolean }) {
  return (
    <div className="badge-live inline-flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold tracking-[0.16em] md:px-5 md:py-2 md:text-[14px]">
      <span className={`h-2.5 w-2.5 rounded-full ${live ? "bg-accentGreen" : "bg-textMuted"}`} />
      <span className={live ? "text-accentGreen" : "text-textMuted"}>{live ? "LIVE" : "OFFLINE"}</span>
    </div>
  );
}
