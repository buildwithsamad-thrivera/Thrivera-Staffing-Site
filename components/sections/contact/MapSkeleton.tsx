import { Icon } from "@/components/icons";

export function MapSkeleton() {
  return (
    <div
      aria-label="Loading interactive headquarters map"
      className="relative flex h-full min-h-[420px] w-full flex-col items-center justify-center overflow-hidden bg-[#151a1e] text-white"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-3 text-center">
        <span className="grid h-11 w-11 animate-pulse place-items-center rounded-full border border-white/20 bg-[#0c1f4a] text-[#1ea5df]">
          <Icon.MapPin className="h-5 w-5" />
        </span>
        <p className="text-xs font-semibold tracking-wide text-white/75">
          Loading interactive vector map…
        </p>
      </div>
    </div>
  );
}
