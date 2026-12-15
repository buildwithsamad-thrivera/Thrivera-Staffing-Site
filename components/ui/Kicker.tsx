export function Kicker({
  index,
  label,
  dark = false,
  className = "",
}: {
  index?: string;
  label: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className={`h-px w-8 ${dark ? "bg-white/30" : "bg-ink/25"}`} />
      <span className={`kicker ${dark ? "text-white/70" : "text-ink-muted"}`}>
        {index && (
          <span className={dark ? "text-accent-400" : "text-accent-600"}>
            {index} /&nbsp;
          </span>
        )}
        {label}
      </span>
    </div>
  );
}
