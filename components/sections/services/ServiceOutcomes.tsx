import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { AnimatedStatValue } from "@/components/ui/Counter";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import type { Service } from "@/lib/services";

export function ServiceOutcomes({ service }: { service: Service }) {
  return (
    <section className="border-y border-white/10 bg-surface-dark py-16 text-white md:py-20">
      <Container>
        <Kicker label="Outcomes" dark className="mb-10" />
        <StaggerGroup className="grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/15">
          {service.outcomes.map((o) => (
            <StaggerItem
              key={o.v}
              className="md:px-10 md:first:pl-0 md:last:pr-0"
            >
              <p className="tabular text-4xl font-light leading-none text-white md:text-5xl">
                <AnimatedStatValue value={o.k} />
              </p>
              <p className="mt-4 text-sm font-medium text-white/75">{o.v}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
