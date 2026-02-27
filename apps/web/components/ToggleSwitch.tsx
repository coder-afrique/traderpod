export default function ToggleSwitch({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`relative h-8 w-14 rounded-pill p-1 transition ${
        checked ? "bg-accentCyan shadow-[0_0_0_4px_rgba(57,220,255,0.18)]" : "bg-textMuted/35"
      }`}
    >
      <span className={`block h-6 w-6 rounded-full bg-white transition ${checked ? "translate-x-6" : "translate-x-0"}`} />
    </button>
  );
}
