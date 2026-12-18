import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import type { Service } from "@/lib/services";

export function ServiceDetailBody({ service }: { service: Service }) {
  return (
    <section className="bg-surface-page py-20 md:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Kicker index="01" label="Overview" />
            <div className="mt-6 space-y-5 text-base leading-[1.65] text-ink-muted md:text-[17px]">
              {service.overview.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[24px] border border-border-default bg-surface-warm p-7 md:p-8">
              <Kicker label="At a glance" />
              <ul className="mt-5 space-y-3.5">
                {service.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <Icon.CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
                    <span className="text-sm font-semibold text-ink">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Kicker index="02" label="What's Included" />
            <ul className="mt-6 divide-y divide-border-default border-y border-border-default">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-3.5 py-4">
                  <Icon.Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
                  <span className="text-sm font-medium text-ink">{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <Kicker index="03" label="How It Runs" />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {service.process.map((p) => (
                <div
                  key={p.n}
                  className="rounded-[20px] border border-border-default bg-surface-subtle p-6"
                >
                  <p className="tabular text-2xl font-bold text-accent-600">{p.n}</p>
                  <p className="mt-3 text-base font-bold tracking-tight text-ink">
                    {p.t}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {p.d}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {service.slug === "compliance-advisory" && (
          <p className="mt-12 border-t border-border-default pt-6 text-xs leading-relaxed text-ink-muted">
            <span className="font-semibold text-ink">Scope Note:</span> Advisory and
            documentation support is provided in coordination with the client&apos;s
            internal HR and legal teams; final statutory responsibility rests with the
            principal employer under applicable law and signed agreements.
          </p>
        )}
      </Container>
    </section>
  );
}
