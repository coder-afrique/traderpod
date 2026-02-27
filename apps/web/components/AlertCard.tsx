import type { Alert } from "@/lib/types";

const styleBySeverity = {
  STOP: "border-alertRed/45 bg-alertRed/8 text-textPrimary",
  HEADS_UP: "border-alertAmber/45 bg-alertAmber/8 text-textPrimary"
};

export default function AlertCard({ alert }: { alert: Alert }) {
  const style = styleBySeverity[alert.severity];
  return (
    <article className={`surface-card rounded-card border p-4 md:p-6 ${style}`}>
      <header className="mb-3 flex items-center gap-4">
        <span className={`h-4 w-4 rounded-full ${alert.severity === "STOP" ? "bg-alertRed" : "bg-alertAmber"}`} />
        <h3 className={`text-sm font-semibold tracking-[0.16em] md:text-base ${alert.severity === "STOP" ? "text-alertRed" : "text-alertAmber"}`}>
          {alert.title}
        </h3>
      </header>
      <p className="text-base leading-snug text-textPrimary md:text-lg">{alert.message}</p>
    </article>
  );
}
