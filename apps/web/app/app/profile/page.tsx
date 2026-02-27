"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import AccentIllustration from "@/components/AccentIllustration";
import PageHeader from "@/components/PageHeader";
import ToggleSwitch from "@/components/ToggleSwitch";
import { getProfile, updatePreferences } from "@/lib/api";
import { useLiveDashboard } from "@/lib/useLiveDashboard";
import { useThemeStore } from "@/store/useThemeStore";

export default function ProfilePage() {
  const { live, localTime } = useLiveDashboard();
  const queryClient = useQueryClient();
  const profile = useQuery({ queryKey: ["profile"], queryFn: getProfile });
  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);

  const prefs = useMutation({
    mutationFn: updatePreferences,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["profile"] })
  });

  function toggleDarkLight() {
    const next = theme === "dark" ? "light" : "dark";
    toggleTheme();
    prefs.mutate({ theme: next });
  }

  const pushOn = profile.data?.preferences.pushAlerts ?? true;
  const hapticsOn = profile.data?.preferences.haptics ?? true;

  return (
    <div className="stack">
      <PageHeader title="Profile" subtitle="Demo user account and preferences" live={live.live} rightNote={localTime} />
      <AccentIllustration label="Identity" />

      <section className="surface-card p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accentCyan/20 text-lg font-semibold">
            {profile.data?.user.name.slice(0, 1) ?? "A"}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-textPrimary">{profile.data?.user.name ?? "Alex Mercer"}</h2>
            <p className="text-sm text-textMuted">{profile.data?.user.email ?? "demo@traderspod.app"}</p>
            <p className="text-xs text-textMuted">{profile.data?.user.role ?? "Prop Trader"}</p>
          </div>
        </div>
      </section>

      <section className="surface-card p-4">
        <h2 className="text-base font-semibold text-textPrimary">Appearance</h2>
        <div className="mt-3 flex items-center justify-between">
          <p className="text-sm text-textPrimary">Dark / Light Mode</p>
          <ToggleSwitch checked={theme === "dark"} onChange={toggleDarkLight} label="Toggle dark mode" />
        </div>
      </section>

      <section className="surface-card p-4">
        <h2 className="text-base font-semibold text-textPrimary">Quick preferences</h2>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <button
            aria-label="Toggle push alerts"
            className={`relative flex h-20 items-center justify-center rounded-2xl border ${
              pushOn ? "border-accentCyan/50 bg-accentCyan/10" : "border-[var(--line-subtle)]"
            }`}
            onClick={() => prefs.mutate({ pushAlerts: !pushOn })}
          >
            <svg viewBox="0 0 24 24" className={`h-8 w-8 fill-none stroke-[2] ${pushOn ? "stroke-accentCyan" : "stroke-textMuted"}`}>
              <path d="M12 4a5 5 0 0 0-5 5v3.5L5 15v1h14v-1l-2-2.5V9a5 5 0 0 0-5-5z" />
              <path d="M10 18a2 2 0 0 0 4 0" />
            </svg>
            <span className={`absolute right-2 top-2 h-2.5 w-2.5 rounded-full ${pushOn ? "bg-accentGreen" : "bg-textMuted"}`} />
          </button>
          <button
            aria-label="Toggle haptics"
            className={`relative flex h-20 items-center justify-center rounded-2xl border ${
              hapticsOn ? "border-accentBlue/50 bg-accentBlue/10" : "border-[var(--line-subtle)]"
            }`}
            onClick={() => prefs.mutate({ haptics: !hapticsOn })}
          >
            <svg viewBox="0 0 24 24" className={`h-8 w-8 fill-none stroke-[2] ${hapticsOn ? "stroke-accentBlue" : "stroke-textMuted"}`}>
              <path d="M9 9h6v6H9z" />
              <path d="M4 12h2m12 0h2M12 4v2m0 12v2" />
            </svg>
            <span className={`absolute right-2 top-2 h-2.5 w-2.5 rounded-full ${hapticsOn ? "bg-accentBlue" : "bg-textMuted"}`} />
          </button>
        </div>
      </section>

      <section className="surface-card p-4">
        <h2 className="text-base font-semibold text-textPrimary">Beta features</h2>
        <ul className="mt-2 space-y-1 text-sm text-textPrimary">
          <li>Session lock: block new trades after 2 consecutive STOP alerts.</li>
          <li>Pre-trade checklist with score gate.</li>
          <li>Voice debrief clips (coming soon).</li>
        </ul>
      </section>
    </div>
  );
}
