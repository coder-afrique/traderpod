"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import PrimaryButton from "@/components/PrimaryButton";
import { connectAccount, login } from "@/lib/api";
import { useSessionStore } from "@/store/useSessionStore";

const connectSchema = z.object({
  email: z.string().email(),
  platform: z.enum(["MT4", "MT5"]),
  server: z.string().min(2),
  login: z.string().min(2),
  investorPassword: z.string().min(2)
});

type ConnectForm = z.infer<typeof connectSchema>;

export default function HomePage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const setToken = useSessionStore((s) => s.setToken);
  const setConnected = useSessionStore((s) => s.setConnected);

  const form = useForm<ConnectForm>({
    resolver: zodResolver(connectSchema),
    defaultValues: {
      email: "demo@traderspod.app",
      platform: "MT5",
      server: "ICMarkets-Demo",
      login: "70012931",
      investorPassword: "readonly123"
    }
  });

  async function onSubmit(values: ConnectForm) {
    setSubmitError(null);
    try {
      const auth = await login(values.email);
      setToken(auth.token);
      await connectAccount({
        platform: values.platform,
        server: values.server,
        login: values.login,
        investorPassword: values.investorPassword
      });
      setConnected(true);
      router.push("/app/dashboard");
    } catch (error) {
      setSubmitError("Connection failed. Confirm API is running and reachable from your phone.");
      console.error(error);
    }
  }

  return (
    <main className="page-wrap">
      <div className="mx-auto max-w-[560px] pt-6">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accentCyan/10">
            <div className="h-4 w-4 rotate-45 border-2 border-accentCyan bg-transparent" />
          </div>
          <p className="text-sm text-textMuted">Step {step + 1} / 3</p>
        </div>

        <div className="relative overflow-hidden">
          <div className="no-scrollbar flex transition-transform duration-500" style={{ transform: `translateX(-${step * 100}%)` }}>
            <section className="w-full shrink-0">
              <div className="surface-card p-6">
                <h1 className="ios-title">Master Your Mind, Master the Market</h1>
                <p className="mt-3 text-sm text-textMuted">
                  Discipline-first trading companion. Clean, read-only, and built to keep your risk behavior honest in real time.
                </p>
                <svg viewBox="0 0 320 120" className="mt-3 h-[86px] w-full">
                  <path d="M5 95 C 45 55, 85 88, 130 58 C 175 30, 240 80, 315 40" fill="none" stroke="var(--accent-cyan)" strokeWidth="4" />
                </svg>
              </div>
            </section>
            <section className="w-full shrink-0">
              <div className="surface-card p-6">
                <h2 className="text-2xl font-bold">How it works</h2>
                <ul className="mt-3 space-y-2 text-sm text-textMuted">
                  <li className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-accentCyan" />
                    Read-only MetaTrader connection via investor password.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-accentBlue" />
                    Live monitoring against your custom rules.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-accentMagenta" />
                    Immediate STOP or HEADS UP feedback.
                  </li>
                </ul>
              </div>
            </section>
            <section className="w-full shrink-0">
              <form className="surface-card p-6" onSubmit={form.handleSubmit(onSubmit)}>
                <h2 className="text-2xl font-bold">Connect Account</h2>
                <p className="mt-1 text-sm text-textMuted">Minimal fields for quick start.</p>
                <div className="mt-4 grid gap-2">
                  <input className="ui-field rounded-xl px-3 py-3 text-sm" placeholder="Email" {...form.register("email")} />
                  {form.formState.errors.email ? <p className="text-xs text-alertRed">{form.formState.errors.email.message}</p> : null}
                  <select className="ui-field rounded-xl px-3 py-3 text-sm" {...form.register("platform")}>
                    <option value="MT5">MT5</option>
                    <option value="MT4">MT4</option>
                  </select>
                  <input className="ui-field rounded-xl px-3 py-3 text-sm" placeholder="Server" {...form.register("server")} />
                  {form.formState.errors.server ? <p className="text-xs text-alertRed">{form.formState.errors.server.message}</p> : null}
                  <input className="ui-field rounded-xl px-3 py-3 text-sm" placeholder="Login" {...form.register("login")} />
                  {form.formState.errors.login ? <p className="text-xs text-alertRed">{form.formState.errors.login.message}</p> : null}
                  <input
                    className="ui-field rounded-xl px-3 py-3 text-sm"
                    type="password"
                    placeholder="Investor password"
                    {...form.register("investorPassword")}
                  />
                  {form.formState.errors.investorPassword ? (
                    <p className="text-xs text-alertRed">{form.formState.errors.investorPassword.message}</p>
                  ) : null}
                </div>
                {submitError ? <p className="mt-3 text-sm text-alertRed">{submitError}</p> : null}
                <PrimaryButton type="button" onClick={form.handleSubmit(onSubmit)} disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting ? "Connecting..." : "Connect MetaTrader"}
                </PrimaryButton>
              </form>
            </section>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="ui-outline rounded-xl px-4 py-2 text-sm text-textMuted disabled:opacity-40"
          >
            Back
          </button>
          <div className="flex gap-1">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className={`h-2 w-2 rounded-full ${step === dot ? "bg-accentCyan" : "bg-textMuted/40"}`} />
            ))}
          </div>
          <button
            type="button"
            disabled={step === 2}
            onClick={() => setStep((s) => Math.min(2, s + 1))}
            className="ui-outline rounded-xl px-4 py-2 text-sm text-textMuted disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </main>
  );
}
