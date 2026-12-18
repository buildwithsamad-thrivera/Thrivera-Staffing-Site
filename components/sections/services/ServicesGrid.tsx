import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

const SERVICES = [
  {
    slug: "workforce-staffing",
    icon: Icon.Users,
    title: "Workforce Staffing Solutions",
    desc: "Flexible staffing models designed to meet changing business demands with structured processes and high productivity.",
  },
  {
    slug: "permanent-hiring",
    icon: Icon.UserCheck,
    title: "Permanent Hiring Solutions",
    desc: "Strategic talent acquisition for long-term roles, supporting the right cultural and skill fit for sustained business growth.",
  },
  {
    slug: "payroll-compliance",
    icon: Icon.FileCheck,
    title: "Payroll & Statutory Support",
    desc: "Accurate, transparent, and structured payroll management supported by dedicated statutory documentation specialists.",
  },
  {
    slug: "rpo-outsourcing",
    icon: Icon.Globe,
    title: "RPO & Workforce Outsourcing",
    desc: "End-to-end recruitment and workforce outsourcing solutions to reduce hiring costs and improve operational efficiency.",
  },
  {
    slug: "digital-hr",
    icon: Icon.Smartphone,
    title: "Digital HR Services – Onboarding & HRMS",
    desc: "Technology-driven onboarding and HRMS solutions for seamless workforce lifecycle management.",
  },
  {
    slug: "workforce-outsourcing",
    icon: Icon.Briefcase,
    title: "Workforce Outsourcing Solutions",
    desc: "End-to-end workforce deployment and management for improved operational efficiency.",
  },
];

const FEATURED = {
  slug: "compliance-advisory",
  icon: Icon.Scale,
  title: "Statutory Advisory & Labour Law Support",
  desc: "Advisory and documentation support to assist your HR and legal teams with regulatory processes.",
};

export function ServicesGrid() {
  return (
    <section className="bg-surface-page py-20 md:py-24">
      <Container>
        <Reveal className="max-w-3xl">
          <Kicker index="02" label="Service Catalogue" />
          <h2 className="mt-5 text-[1.875rem] font-normal leading-[1.2] tracking-[-0.02em] text-ink md:text-[2.5rem]">
            End-to-End{" "}
            <span className="font-semibold text-navy-900">Workforce &amp; HR Solutions.</span>
          </h2>
        </Reveal>

        {/* 6 delivery services */}
        <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const I = s.icon;
            return (
              <StaggerItem key={s.slug} className="flex">
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex w-full flex-col rounded-[24px] border border-border-default bg-surface-subtle p-7 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-1 hover:border-navy-900/30 hover:bg-white hover:card-shadow-md md:p-8"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-[10px] bg-navy-900 text-white transition-colors group-hover:bg-accent-500">
                      <I className="h-5 w-5" />
                    </span>
                    <span className="tabular text-xs font-bold text-ink-subtle">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold leading-snug tracking-tight text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                    {s.desc}
                  </p>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 transition-colors group-hover:text-navy-900">
                    Learn more
                    <Icon.ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Featured 7th service — Advisory layer */}
        <Reveal className="mt-8">
          <Link
            href={`/services/${FEATURED.slug}`}
            className="group flex flex-col items-start gap-6 rounded-[24px] border border-white/10 bg-surface-dark p-8 text-white card-shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-950 md:flex-row md:items-center md:gap-10 md:p-10"
          >
            <div className="flex flex-1 items-start gap-5">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[16px] bg-accent-500 text-white">
                <FEATURED.icon className="h-6 w-6" />
              </span>
              <div>
                <p className="kicker text-accent-300">Advisory layer</p>
                <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight text-white md:text-2xl">
                  {FEATURED.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">
                  {FEATURED.desc}
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-accent-300 transition-transform group-hover:translate-x-1 group-hover:text-white">
              Learn more
              <Icon.ArrowRight className="h-4 w-4" />
            </div>
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
