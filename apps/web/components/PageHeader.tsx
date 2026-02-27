import LiveBadge from "./LiveBadge";

export default function PageHeader({
  title,
  subtitle,
  live,
  rightNote
}: {
  title: string;
  subtitle?: string;
  live?: boolean;
  rightNote?: string;
}) {
  return (
    <header className="mb-4 pt-2">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="ios-title">{title}</h1>
          {subtitle ? <p className="mt-1 text-sm text-textMuted md:text-base">{subtitle}</p> : null}
        </div>
        {typeof live === "boolean" ? (
          <div className="text-right">
            <LiveBadge live={live} />
            {rightNote ? <p className="mt-1 text-xs text-textMuted">{rightNote}</p> : null}
          </div>
        ) : null}
      </div>
    </header>
  );
}
