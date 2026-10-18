import Link from "next/link";

type Variant = "primary" | "accent" | "outline" | "light" | "ghost" | "secondary";
type Size = "sm" | "md" | "lg";

type Props = {
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

export function Button({ href, variant = "primary", size = "md", className = "", children }: Props) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-all duration-200 active:scale-[.98] whitespace-nowrap";

  const sizes: Record<Size, string> = {
    sm: "px-4 py-2 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3 text-sm tracking-wide",
  };

  const variants: Record<Variant, string> = {
    primary:   "bg-navy-900 text-white hover:bg-navy-700",
    secondary: "bg-slate-900 text-white hover:bg-slate-800",
    accent:    "bg-accent-500 text-white hover:bg-accent-600 font-bold",
    outline:   "border border-navy-900/15 text-navy-900 hover:bg-navy-900 hover:text-white",
    ghost:     "border border-navy-900/15 text-navy-900 hover:bg-navy-900 hover:text-white",
    light:     "bg-white text-navy-900 hover:bg-cream-100 shadow-sm",
  };

  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button className={cls}>{children}</button>;
}