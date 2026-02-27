import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "var(--bg-base)",
        card: "var(--bg-card)",
        cardElevated: "var(--bg-card-elevated)",
        textPrimary: "var(--text-primary)",
        textMuted: "var(--text-muted)",
        accentCyan: "var(--accent-cyan)",
        accentBlue: "var(--accent-blue)",
        accentGreen: "var(--accent-green)",
        accentMagenta: "var(--accent-magenta)",
        accentOrange: "var(--accent-orange)",
        alertRed: "var(--alert-red)",
        alertAmber: "var(--alert-amber)"
      },
      borderRadius: {
        card: "var(--radius-card)",
        pill: "var(--radius-pill)"
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
        live: "var(--glow-live)",
        danger: "var(--glow-danger)"
      }
    }
  },
  plugins: []
};

export default config;
