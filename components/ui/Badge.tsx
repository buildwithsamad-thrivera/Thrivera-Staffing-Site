export function Badge({
  children,
  variant = "brand",
  className = "",
}: {
  children: React.ReactNode;
  variant?: "brand" | "dark" | "outline" | "accent";
  className?: string;
}) {
  const styles = {
    brand:   "bg-blue-50 text-blue-700 ring-1 ring-blue-100",
    accent:  "bg-cyan-50 text-cyan-700 ring-1 ring-cyan-100",
    dark:    "bg-white/10 text-white ring-1 ring-white/15",
    outline: "bg-transparent text-slate-700 ring-1 ring-slate-200",
  }[variant];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${styles} ${className}`}>
      {children}
    </span>
  );
}