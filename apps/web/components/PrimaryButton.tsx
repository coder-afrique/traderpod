export default function PrimaryButton({
  children,
  onClick,
  disabled,
  type = "button"
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="mt-8 w-full rounded-card bg-accentCyan px-6 py-4 text-[17px] font-bold text-[#04131f] transition hover:brightness-105 disabled:opacity-50"
    >
      {children}
    </button>
  );
}
