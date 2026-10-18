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
      <h2 className={`text-3xl md:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] tracking-tight ${dark ? "text-white" : "text-slate-900"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-blue-100/80" : "text-slate-600"}`}>
          {description}
        </p>
      )}
    </div>
  );
}