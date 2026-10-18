import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";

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
  title: "Compliance Advisory & Labour Law Support",
  desc: "Expert advisory and compliance support to minimize risk and ensure regulatory adherence.",
};

export function ServicesGrid() {
  return (
    <section className="bg-white py-20 md:py-28">
      <Container>
        {/* Header */}
        <div className="max-w-3xl">
          <Kicker index="02" label="Service Catalogue" />
          <h2 className="mt-5 text-3xl font-black leading-[1.1] tracking-tight text-navy-900 md:text-4xl">
            End-to-End Workforce &amp; HR Solutions.
          </h2>
        </div>

        {/* 6 delivery services */}
        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-navy-900/10 bg-navy-900/10 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const I = s.icon;
            return (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group flex flex-col bg-white p-7 transition-colors hover:bg-cream-50"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-md bg-navy-900 text-white transition-transform group-hover:-translate-y-0.5">
                    <I className="h-5 w-5" />
                  </span>
                  <span className="tabular text-xs font-semibold text-navy-900/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-bold leading-snug tracking-tight text-navy-900">
                  {s.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-900/65">
                  {s.desc}
                </p>
                <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-accent-600 opacity-0 transition-opacity group-hover:opacity-100">
                  Learn more <Icon.ArrowRight className="h-3 w-3" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Featured 7th service — support layer */}
        <div className="mt-6">
          <Link
            href={`/services/${FEATURED.slug}`}
            className="group relative flex flex-col items-start gap-6 overflow-hidden rounded-lg bg-navy-950 p-8 transition-colors hover:bg-navy-900 md:flex-row md:items-center md:gap-10 md:p-10"
          >
            {/* Decorative */}
            <div className="absolute inset-0 grid-lines-dark opacity-50" />
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent-500/15 blur-3xl" />

            <div className="relative flex flex-1 items-start gap-5">
              <span className="grid h-14 w-14 flex-shrink-0 place-items-center rounded-md bg-accent-500 text-white">
                <FEATURED.icon className="h-6 w-6" />
              </span>
              <div>
                <p className="kicker text-accent-400">Advisory layer</p>
                <h3 className="mt-2 text-xl font-bold leading-snug tracking-tight text-white md:text-2xl">
                  {FEATURED.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/65">
                  {FEATURED.desc}
                </p>
              </div>
            </div>

            <div className="relative flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-accent-400 transition-transform group-hover:translate-x-1">
              Learn more <Icon.ArrowRight className="h-4 w-4" />
            </div>
          </Link>
        </div>
      </Container>
    </section>
  );
}