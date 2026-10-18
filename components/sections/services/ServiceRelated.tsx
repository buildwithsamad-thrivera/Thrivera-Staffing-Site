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
    <section className="bg-cream-50 py-20 md:py-24">
      <Container>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Kicker label="Explore more" />
            <h2 className="mt-3 text-2xl font-black leading-tight tracking-tight text-navy-900 md:text-3xl">
              Services that often go with {currentTitle}
            </h2>
          </div>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-800"
          >
            All services
            <Icon.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid gap-px overflow-hidden rounded-lg border border-navy-900/10 bg-navy-900/10 md:grid-cols-3">
          {related.map((r) => {
            const I = r.icon;
            return (
              <Link
                key={r.slug}
                href={`/services/${r.slug}`}
                className="group flex flex-col bg-white p-7 transition-colors hover:bg-cream-100"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-md bg-navy-900 text-white">
                    <I className="h-5 w-5" />
                  </span>
                  <Icon.ArrowUpRight className="h-4 w-4 text-navy-900/25 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-600" />
                </div>
                <h3 className="mt-5 text-lg font-bold leading-snug tracking-tight text-navy-900">
                  {r.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-900/65">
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