import { Badge } from "./Badge";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "left";
  dark?: boolean;
}) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-3xl ${alignment} mb-14`}>
      {eyebrow && (
        <Badge variant={dark ? "dark" : "brand"} className="mb-4">
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {eyebrow}
        </Badge>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-[2.5rem] font-normal leading-[1.15] tracking-[-0.02em] ${dark ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/75" : "text-ink-muted"}`}>
          {description}
        </p>
      )}
    </div>
  );
}