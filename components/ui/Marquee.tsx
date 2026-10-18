export function Marquee({ children, speed = 45 }: { children: React.ReactNode; speed?: number }) {
  return (
    <div className="relative overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div className="flex w-max animate-[marquee_45s_linear_infinite] gap-12" style={{ animationDuration: `${speed}s` }}>
        <div className="flex shrink-0 gap-12">{children}</div>
        <div className="flex shrink-0 gap-12" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}