"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/app/dashboard", label: "Home", icon: "home" },
  { href: "/app/alerts", label: "Alerts", icon: "alert" },
  { href: "/app/rules", label: "Rules", icon: "rules" },
  { href: "/app/insights", label: "Insights", icon: "insights" },
  { href: "/app/profile", label: "Profile", icon: "profile" }
];

function TabIcon({ name }: { name: string }) {
  if (name === "home") return <path d="M3 10.5 12 3l9 7.5V20h-6v-6h-6v6H3z" />;
  if (name === "alert") return <path d="M12 2 2 20h20L12 2zm0 6v5m0 3h.01" />;
  if (name === "rules") return <path d="M4 6h10M4 12h16M4 18h8m7-13 2 2-5 5-3 1 1-3 5-5z" />;
  if (name === "insights") return <path d="M4 18h16M6 16l4-5 4 3 4-7" />;
  return <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 9a7 7 0 0 1 14 0" />;
}

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="bottom-nav">
      <ul className="grid grid-cols-5 gap-1">
        {tabs.map((tab) => {
          const active = pathname === tab.href;
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                className={`block rounded-xl px-1 py-2 text-center text-[11px] font-semibold md:text-sm ${
                  active ? "bg-accentCyan/12 text-textPrimary" : "text-textMuted"
                }`}
              >
                <svg viewBox="0 0 24 24" className="mx-auto mb-1 h-4 w-4 fill-none stroke-current stroke-[1.8]">
                  <TabIcon name={tab.icon} />
                </svg>
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
