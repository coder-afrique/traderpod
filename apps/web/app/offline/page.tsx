import AppShellMobile from "@/components/AppShellMobile";

export default function OfflinePage() {
  return (
    <AppShellMobile>
      <section className="surface-card mt-24 rounded-card p-6 text-center">
        <h1 className="text-3xl font-bold">Offline Mode</h1>
        <p className="mt-3 text-lg text-textMuted">
          You are offline. Cached shell is active. Reconnect to resume live monitoring.
        </p>
      </section>
    </AppShellMobile>
  );
}
