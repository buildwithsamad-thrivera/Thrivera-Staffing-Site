import Image from "next/image";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page content"
      className="flex min-h-screen flex-col items-center justify-center bg-surface-subtle px-5 py-16 text-ink"
    >
      <div className="w-full max-w-md rounded-[24px] border border-border-default bg-white p-8 text-center card-shadow-sm">
        <div className="relative mx-auto flex h-16 w-16 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-ping rounded-full bg-accent-500/15"
          />
          <span className="relative grid h-14 w-14 place-items-center rounded-[14px] border border-border-default bg-white card-shadow-sm">
            <Image
              src="/logo/v1.png"
              alt="Thrivera"
              width={36}
              height={36}
              priority
              className="h-9 w-9 object-contain"
            />
          </span>
        </div>

        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-navy-900">
          Thrivera Staffing Services
        </p>

        {/* Animated #0284c7 progress bar */}
        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle">
          <div
            className="h-full w-1/2 rounded-full bg-accent-500"
            style={{ animation: "loading-bar 1.3s ease-in-out infinite" }}
          />
        </div>

        {/* Minimal skeleton framing */}
        <div className="mt-6 space-y-2.5">
          <div className="mx-auto h-3 w-3/4 animate-pulse rounded bg-surface-subtle" />
          <div className="mx-auto h-3 w-1/2 animate-pulse rounded bg-surface-subtle" />
        </div>
      </div>
    </div>
  );
}
