type CardVariant = "raised" | "subtle" | "warm" | "dark";
type CardRadius = "md" | "lg" | "squircle";

export function Card({
  children,
  variant = "raised",
  radius = "squircle",
  interactive = false,
  className = "",
}: {
  children: React.ReactNode;
  variant?: CardVariant;
  radius?: CardRadius;
  interactive?: boolean;
  className?: string;
}) {
  const surfaces: Record<CardVariant, string> = {
    raised: "bg-surface-page border border-border-subtle text-ink card-shadow-sm",
    subtle: "bg-surface-subtle border border-border-default text-ink",
    warm: "bg-surface-warm border border-border-default text-ink",
    dark: "bg-surface-dark border border-white/10 text-white",
  };

  const radii: Record<CardRadius, string> = {
    md: "rounded-[10px]",
    lg: "rounded-[16px]",
    squircle: "rounded-[24px]",
  };

  const hover = interactive
    ? "transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-1 hover:border-border-strong hover:card-shadow-md"
    : "";

  return (
    <div className={`${surfaces[variant]} ${radii[radius]} ${hover} ${className}`}>
      {children}
    </div>
  );
}
