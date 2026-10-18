import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import type { Service } from "@/lib/services";

export function ServiceDetailBody({ service }: { service: Service }) {
  return (
    <section className="bg-white py-20 md:py-28">
      <Container>
        <div className="grid gap-16 lg:grid-cols-12">
          {/* Overview + Highlights */}
          <div className="lg:col-span-7">
            <Kicker index="01" label="Overview" />
            <div className="mt-6 space-y-5 text-base leading-relaxed text-navy-900/75">
              {service.overview.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg border border-navy-900/10 bg-cream-50 p-7">
              <Kicker label="At a glance" />
              <ul className="mt-5 space-y-3">
                {service.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <Icon.CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent-600" />
                    <span className="text-sm font-medium text-navy-900">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Deliverables + Process */}
        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          {/* Deliverables */}
          <div className="lg:col-span-5">
            <Kicker index="02" label="What's Included" />
            <ul className="mt-6 divide-y divide-navy-900/10 border-y border-navy-900/10">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-4 py-4">
                  <Icon.Check className="mt-1 h-4 w-4 flex-shrink-0 text-accent-500" />
                  <span className="text-sm font-medium text-navy-900">{d}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Process */}
          <div className="lg:col-span-7">
            <Kicker index="03" label="How It Runs" />
            <div className="mt-6 grid gap-px overflow-hidden rounded-lg border border-navy-900/10 bg-navy-900/10 sm:grid-cols-2">
              {service.process.map((p) => (
                <div key={p.n} className="bg-white p-6">
                  <p className="tabular text-3xl font-black text-accent-500">{p.n}</p>
                  <p className="mt-4 text-base font-bold tracking-tight text-navy-900">
                    {p.t}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy-900/65">
                    {p.d}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}