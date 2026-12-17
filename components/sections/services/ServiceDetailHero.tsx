import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";
import type { Service } from "@/lib/services";

export function ServiceDetailHero({ service }: { service: Service }) {
  const I = service.icon;

  return (
    <section className="border-b border-border-default bg-surface-subtle">
      <Container className="py-14 md:py-20 lg:py-24">
        <nav className="flex flex-wrap items-center gap-2 text-xs font-medium text-ink-muted" aria-label="Breadcrumb">
          <Link href="/" className="transition-colors hover:text-navy-900">
            Home
          </Link>
          <span>/</span>
          <Link href="/services" className="transition-colors hover:text-navy-900">
            Services
          </Link>
          <span>/</span>
          <span className="text-ink">{service.title}</span>
        </nav>

        <div className="mt-8 max-w-4xl">
          <div className="flex items-center gap-3.5">
            <span className="grid h-11 w-11 place-items-center rounded-[10px] bg-navy-900 text-white">
              <I className="h-5 w-5" />
            </span>
            <Kicker label="Service" />
          </div>

          <h1 className="mt-6 text-[2.25rem] font-normal leading-[1.12] tracking-[-0.025em] text-ink sm:text-[3rem] lg:text-[3.5rem]">
            <span className="font-semibold text-navy-900">{service.title}</span>
          </h1>

          <p className="mt-4 text-lg font-medium text-teal-700 md:text-2xl">
            {service.tagline}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-[1.6] text-ink-muted md:text-lg">
            {service.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/contact" variant="accent" size="lg">
              Request a Proposal
              <Icon.ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/services" variant="outline" size="lg">
              All Services
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
