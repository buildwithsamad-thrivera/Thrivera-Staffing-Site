export function Badge({
  children,
  variant = "brand",
  className = "",
}: {
  children: React.ReactNode;
  variant?: "brand" | "dark" | "outline" | "accent" | "subtle";
  className?: string;
}) {
  const styles = {
    brand: "bg-navy-900 text-white",
    accent: "bg-accent-50 text-accent-700 ring-1 ring-accent-500/20",
    subtle: "bg-surface-subtle text-ink border border-border-default",
    dark: "bg-white/10 text-white ring-1 ring-white/15",
    outline: "bg-transparent text-ink-muted ring-1 ring-border-default",
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] ${styles} ${className}`}
    >
      {children}
    </span>
  );
}
