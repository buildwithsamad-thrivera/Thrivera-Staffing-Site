import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Button } from "@/components/ui/Button";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

const SERVICES = [
  {
    slug: "workforce-staffing",
    tag: "Workforce Staffing",
    icon: Icon.Users,
    image: "/images/service-1.jpg",
    imageAlt: "Agile corporate workforce teams collaborating across a modern enterprise office",
    title: "Workforce Staffing Solutions",
    desc: "Flexible staffing models designed to meet changing business demands with structured processes and high productivity.",
  },
  {
    slug: "permanent-hiring",
    tag: "Permanent Hiring",
    icon: Icon.UserCheck,
    image: "/images/service-2.jpg",
    imageAlt: "Senior hiring leader interviewing a candidate in a contemporary glass boardroom",
    title: "Permanent Hiring Solutions",
    desc: "Strategic talent acquisition for long-term roles, supporting the right cultural and skill fit for sustained business growth.",
  },
  {
    slug: "payroll-compliance",
    tag: "Payroll & Support",
    icon: Icon.FileCheck,
    image: "/images/service-3.jpg",
    imageAlt: "Payroll and statutory documentation specialist reviewing multi-state workforce records",
    title: "Payroll & Statutory Support",
    desc: "Accurate, transparent, and structured payroll management supported by dedicated statutory documentation specialists.",
  },
  {
    slug: "rpo-outsourcing",
    tag: "RPO & Outsourcing",
    icon: Icon.Globe,
    image: "/images/service-4.jpg",
    imageAlt: "Dedicated recruitment process outsourcing team coordinating pan-India hiring pipelines",
    title: "RPO & Workforce Outsourcing",
    desc: "End-to-end recruitment and workforce outsourcing solutions to reduce hiring costs and improve operational efficiency.",
  },
];

export function ServicesSection() {
  return (
    <section className="border-y border-border-default bg-surface-subtle py-20 md:py-24">
      <Container>
        {/* Header */}
        <Reveal>
          <div className="mb-12 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Kicker index="02" label="Services" />
              <h2 className="mt-5 max-w-2xl text-[1.875rem] font-normal leading-[1.2] tracking-[-0.02em] text-ink md:text-[2.5rem]">
                End-to-end{" "}
                <span className="font-semibold text-navy-900">workforce &amp; HR solutions.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
                Thrivera delivers scalable, accountable, and technology-driven workforce solutions
                that help businesses hire faster, manage better, and grow confidently across India.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Button href="/services" variant="outline" size="md">
                Explore All Services
                <Icon.ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Reveal>

        {/* Visual Editorial Service Cards */}
        <StaggerGroup className="grid gap-7 md:grid-cols-2">
          {SERVICES.map((s, i) => {
            const I = s.icon;
            return (
              <StaggerItem key={s.slug} className="flex">
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex w-full flex-col overflow-hidden rounded-[24px] border border-border-default bg-white card-shadow-sm transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-1 hover:border-navy-900/30 hover:card-shadow-md"
                >
                  {/* 16:10 Workplace Photo Header */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border-subtle bg-surface-dark">
                    <Image
                      src={s.image}
                      alt={s.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#151a1e]/60 via-[#151a1e]/10 to-transparent"
                    />

                    <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 backdrop-blur-xs card-shadow-sm">
                      <I className="h-3.5 w-3.5 text-navy-900" />
                      <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-navy-900">
                        {s.tag}
                      </span>
                    </div>

                    <span className="absolute right-5 top-5 rounded-full bg-[#151a1e]/75 px-3 py-1 tabular text-xs font-bold text-white backdrop-blur-xs">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Editorial Card Copy */}
                  <div className="flex flex-1 flex-col p-7 md:p-8">
                    <h3 className="text-xl font-semibold tracking-tight text-ink md:text-2xl">
                      {s.title}
                    </h3>
                    <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-muted">
                      {s.desc}
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-5">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 transition-colors group-hover:text-navy-900">
                        Explore Service
                        <Icon.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                      <Icon.ArrowUpRight className="h-4 w-4 text-ink-subtle transition-colors group-hover:text-accent-600" />
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}
