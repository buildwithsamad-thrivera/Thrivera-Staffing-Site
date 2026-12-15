import Link from "next/link";

export type ButtonVariant =
  | "primary"
  | "accent"
  | "secondary"
  | "outline"
  | "outline-dark"
  | "light"
  | "ghost";

export type ButtonSize = "sm" | "md" | "lg";

type Props = {
  href?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
};

export function Button({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  type = "button",
  disabled,
  onClick,
}: Props) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-[2px] font-semibold transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] active:scale-[.985] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500";

  const sizes: Record<ButtonSize, string> = {
    sm: "px-4 py-2 text-xs tracking-[0.02em]",
    md: "px-5 py-3 text-sm tracking-[0.01em]",
    lg: "px-7 py-3.5 text-sm font-bold tracking-[0.02em]",
  };

  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-navy-900 text-white border border-navy-900 hover:bg-navy-800 hover:border-navy-800",
    secondary:
      "bg-teal-900 text-white border border-teal-900 hover:bg-teal-700 hover:border-teal-700",
    accent:
      "bg-accent-500 text-white border border-accent-500 hover:bg-accent-600 hover:border-accent-600 font-bold",
    outline:
      "border border-border-default bg-white text-ink hover:border-navy-900 hover:bg-surface-subtle",
    "outline-dark":
      "border border-white/25 bg-transparent text-white hover:bg-white hover:text-ink",
    light:
      "bg-white text-navy-900 border border-white hover:bg-surface-subtle",
    ghost:
      "bg-transparent text-teal-700 border border-transparent hover:text-navy-900 px-0",
  };

  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
    if (isExternal) {
      return (
        <a href={href} className={cls}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
