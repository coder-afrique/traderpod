export default function RuleChip({ children }: { children: React.ReactNode }) {
  return <span className="muted-chip inline-flex rounded-pill px-3 py-1 text-xs text-textPrimary">{children}</span>;
}
