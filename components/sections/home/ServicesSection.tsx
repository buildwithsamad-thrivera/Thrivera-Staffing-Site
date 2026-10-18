import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Button } from "@/components/ui/Button";

const SERVICES = [
  {
    slug: "workforce-staffing",
    icon: Icon.Users,
    title: "Workforce Staffing Solutions",
    desc: "Flexible staffing models designed to meet changing business demands without compromising compliance or productivity.",
  },
  {
    slug: "permanent-hiring",
    icon: Icon.UserCheck,
    title: "Permanent Hiring Solutions",
    desc: "Strategic talent acquisition for long-term roles, ensuring the right cultural and skill fit for sustained business growth.",
  },
  {
    slug: "payroll-compliance",
    icon: Icon.FileCheck,
    title: "Payroll & Statutory Compliance",
    desc: "Accurate, transparent, and fully compliant payroll management supported by strong labor law expertise.",
  },
  {
    slug: "rpo-outsourcing",
    icon: Icon.Globe,
    title: "RPO & Workforce Outsourcing",
    desc: "End-to-end recruitment and workforce outsourcing solutions to reduce hiring costs and improve operational efficiency.",
  },
];

export function ServicesSection() {
  return (
    <section className="border-t border-navy-900/10 bg-cream-50 py-20 md:py-28">
      <Container>
        {/* Header */}
        <div className="mb-14 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Kicker index="02" label="Services" />
            <h2 className="mt-5 max-w-2xl text-3xl font-black leading-[1.1] tracking-tight text-navy-900 md:text-4xl">
              End-to-end workforce &amp; HR solutions.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-900/65">
              Thrivera delivers scalable, compliant, and technology-driven workforce solutions
              that help businesses hire faster, manage better, and grow confidently across India.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Button href="/services" variant="outline" size="md">
              Explore All Services <Icon.ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid gap-px overflow-hidden rounded-lg border border-navy-900/10 bg-navy-900/10 md:grid-cols-2">
          {SERVICES.map((s, i) => {
            const I = s.icon;
            return (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group flex flex-col bg-white p-8 transition-colors hover:bg-cream-100 md:p-10"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-md bg-navy-900 text-white transition-transform group-hover:-translate-y-0.5">
                    <I className="h-5 w-5" />
                  </span>
                  <span className="tabular text-xs font-semibold text-navy-900/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold tracking-tight text-navy-900 md:text-2xl">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-900/65">
                  {s.desc}
                </p>
                <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-accent-600 opacity-0 transition-opacity group-hover:opacity-100">
                  Learn more <Icon.ArrowRight className="h-3 w-3" />
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}