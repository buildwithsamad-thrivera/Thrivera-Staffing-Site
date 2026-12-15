import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";

const PILLARS = [
  { icon: Icon.Globe, text: "PAN-India delivery" },
  { icon: Icon.Shield, text: "100% statutory compliance" },
  { icon: Icon.Smartphone, text: "Technology-led operations" },
];

export function ServicesHero() {
  return (
    <section className="border-b border-border-default bg-surface-subtle">
      <Container className="py-14 md:py-20 lg:py-24">
        <nav className="flex items-center gap-2 text-xs font-medium text-ink-muted" aria-label="Breadcrumb">
          <Link href="/" className="transition-colors hover:text-navy-900">
            Home
          </Link>
          <span>/</span>
          <span className="text-ink">Services</span>
        </nav>

        <div className="mt-8 max-w-4xl">
          <Kicker index="01" label="Services" />

          <h1 className="mt-6 text-[2.375rem] font-normal leading-[1.12] tracking-[-0.025em] text-ink sm:text-[3rem] lg:text-[3.75rem]">
            Reliable Workforce &amp; HR Solutions for{" "}
            <span className="font-bold text-navy-900 underline decoration-accent-500 decoration-[3px] underline-offset-[6px]">
              Growing Businesses
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-[1.6] text-ink-muted md:text-lg">
            Thrivera delivers scalable, compliant, and technology-driven workforce
            solutions that help businesses hire faster, manage better, and grow
            confidently across India.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href="/contact" variant="accent" size="lg">
              Talk to Our Experts
              <Icon.ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/#case-studies" variant="outline" size="lg">
              See Client Results
            </Button>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {PILLARS.map((p) => {
            const I = p.icon;
            return (
              <div
                key={p.text}
                className="flex items-center gap-2.5 rounded-full border border-border-default bg-white px-4 py-2 card-shadow-sm"
              >
                <I className="h-4 w-4 text-accent-600" />
                <span className="text-xs font-semibold text-ink">{p.text}</span>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
