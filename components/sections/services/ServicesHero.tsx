import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";

const PILLARS = [
  { icon: Icon.Globe,      text: "PAN-India delivery" },
  { icon: Icon.Shield,     text: "100% statutory compliance" },
  { icon: Icon.Smartphone, text: "Technology-led operations" },
];

export function ServicesHero() {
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
            <span className="text-navy-900">Services</span>
          </nav>

          <div className="mt-8 max-w-4xl">
            <Kicker index="01" label="Services" />

            <h1 className="mt-6 text-[2.5rem] font-black leading-[1.02] tracking-[-0.03em] text-navy-900 md:text-5xl lg:text-6xl">
              Reliable Workforce &amp; HR Solutions for{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Growing Businesses</span>
                <span className="absolute -bottom-1 left-0 h-1.5 w-full bg-accent-500" />
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-navy-900/70">
              Thrivera delivers scalable, compliant, and technology-driven workforce
              solutions that help businesses hire faster, manage better, and grow
              confidently across India.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="/contact" variant="accent" size="lg">
                Talk to Our Experts <Icon.ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/case-studies" variant="outline" size="lg">
                See Client Results
              </Button>
            </div>
          </div>

          {/* Pillars */}
          <div className="mt-12 flex flex-wrap gap-3">
            {PILLARS.map((p) => {
              const I = p.icon;
              return (
                <div
                  key={p.text}
                  className="flex items-center gap-2 rounded-md border border-navy-900/10 bg-white px-3.5 py-2"
                >
                  <I className="h-4 w-4 text-accent-600" />
                  <span className="text-xs font-semibold text-navy-900">{p.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}