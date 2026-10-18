import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";
import type { Service } from "@/lib/services";

export function ServiceDetailHero({ service }: { service: Service }) {
  const I = service.icon;

  return (
    <section className="relative overflow-hidden border-b border-navy-900/10 bg-cream-50">
      <div className="absolute inset-0 grid-lines opacity-40" />
      <div className="absolute -top-32 right-1/3 h-[420px] w-[420px] rounded-full bg-accent-500/8 blur-[120px]" />

      <Container className="relative">
        <div className="py-16 lg:py-24">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-navy-900/50">
            <Link href="/" className="hover:text-navy-900">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-navy-900">Services</Link>
            <span>/</span>
            <span className="text-navy-900">{service.title}</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-9">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-md bg-navy-900 text-white">
                  <I className="h-5 w-5" />
                </span>
                <Kicker label="Service" />
              </div>

              <h1 className="mt-6 text-[2.5rem] font-black leading-[1.02] tracking-[-0.03em] text-navy-900 md:text-5xl lg:text-6xl">
                {service.title}
              </h1>

              <p className="mt-5 text-xl font-medium text-navy-900/70 md:text-2xl">
                {service.tagline}
              </p>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-navy-900/65">
                {service.description}
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <Button href="/contact" variant="accent" size="lg">
                  Request a Proposal <Icon.ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="/services" variant="outline" size="lg">
                  All Services
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}