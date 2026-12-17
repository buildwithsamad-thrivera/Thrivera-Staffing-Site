import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import type { Service } from "@/lib/services";

export function ServiceRelated({
  related,
  currentTitle,
}: {
  related: Service[];
  currentTitle: string;
}) {
  return (
    <section className="border-t border-border-default bg-surface-subtle py-20 md:py-24">
      <Container>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Kicker label="Explore more" />
            <h2 className="mt-3 text-2xl font-normal leading-tight tracking-tight text-ink md:text-3xl">
              Services that often go with{" "}
              <span className="font-semibold text-navy-900">{currentTitle}</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-teal-700 transition-colors hover:text-navy-900"
          >
            All services
            <Icon.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {related.map((r) => {
            const I = r.icon;
            return (
              <Link
                key={r.slug}
                href={`/services/${r.slug}`}
                className="group flex flex-col rounded-[24px] border border-border-default bg-white p-7 card-shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-navy-900/30 hover:card-shadow-md"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-[10px] bg-navy-900 text-white transition-colors group-hover:bg-accent-500">
                    <I className="h-5 w-5" />
                  </span>
                  <Icon.ArrowUpRight className="h-4 w-4 text-ink-subtle transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-600" />
                </div>
                <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight text-ink">
                  {r.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                  {r.tagline}
                </p>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
