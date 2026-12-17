"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error boundary caught:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center bg-surface-subtle py-16 text-ink">
      <Container>
        <div className="mx-auto max-w-xl overflow-hidden rounded-[24px] border border-border-default bg-white card-shadow-md">
          <div className="h-1.5 w-full bg-navy-900" />

          <div className="p-8 md:p-10">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[10px] bg-accent-50 text-accent-600">
                <Icon.AlertCircle className="h-5 w-5" />
              </span>
              <Kicker label="Unexpected Error" />
            </div>

            <h1 className="mt-5 text-2xl font-bold tracking-tight text-ink md:text-3xl">
              Something went wrong while loading this view.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              A temporary issue interrupted this request. You can retry loading
              the page or return to the homepage.
            </p>

            {error.digest && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border-default bg-surface-subtle px-3.5 py-1 text-xs text-ink-muted">
                <span>Reference:</span>
                <span className="tabular font-semibold text-ink">
                  {error.digest}
                </span>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => reset()}
                className="inline-flex items-center gap-2 rounded-[2px] bg-accent-500 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-accent-600"
              >
                <Icon.RotateCcw className="h-4 w-4" />
                Try Again
              </button>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-[2px] border border-border-default bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-navy-900 hover:bg-surface-subtle"
              >
                Go to Homepage
                <Icon.ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
