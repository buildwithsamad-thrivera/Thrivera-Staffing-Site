import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import type { Service } from "@/lib/services";

export function ServiceOutcomes({ service }: { service: Service }) {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-navy-950 py-16 md:py-20">
      <div className="absolute inset-0 grid-lines-dark" />
      <div className="absolute -top-32 left-1/4 h-[380px] w-[380px] rounded-full bg-brand-700/25 blur-[120px]" />
      <div className="absolute -bottom-32 right-1/4 h-[380px] w-[380px] rounded-full bg-accent-500/10 blur-[120px]" />

      <Container className="relative">
        <Kicker label="Outcomes" dark className="mb-10" />
        <div className="grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/10">
          {service.outcomes.map((o) => (
            <div key={o.v} className="md:px-8 md:first:pl-0 md:last:pr-0">
              <p className="text-4xl font-black tabular leading-none text-white md:text-5xl">
                {o.k}
              </p>
              <p className="mt-4 text-sm text-white/70">{o.v}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}