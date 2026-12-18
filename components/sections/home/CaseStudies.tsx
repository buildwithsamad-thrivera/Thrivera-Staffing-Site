import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

const CASES = [
  {
    slug: "workforce-staffing",
    image: "/images/case-1.jpg",
    imageAlt: "Enterprise field and retail workforce deployment briefing across Indian hubs",
    impact: "PAN-India Multi-Site Rollout",
    title: "Corporate Bulk Hiring & Workforce Deployment",
    desc: "We successfully managed large-scale hiring and deployment for a fast-growing enterprise, supporting timely onboarding, documentation coordination, and seamless workforce operations across multiple locations.",
    client: "Enterprise Organization",
    service: "Staffing Solutions",
  },
  {
    slug: "permanent-hiring",
    image: "/images/case-2.jpg",
    imageAlt: "Senior leadership and executive assessment meeting in a corporate boardroom",
    impact: "Mid-to-Senior Leadership",
    title: "Executive & Leadership Hiring Program",
    desc: "Delivered strategic leadership hiring by identifying, assessing, and onboarding senior professionals aligned with the client's business vision and culture.",
    client: "Mid-to-Large Enterprise",
    service: "Permanent Hiring & Executive Search",
  },
  {
    slug: "payroll-compliance",
    image: "/images/case-3.jpg",
    imageAlt: "Centralized payroll operations and statutory documentation support review",
    impact: "Structured Governance",
    title: "Payroll & Statutory Support Management",
    desc: "Implemented end-to-end payroll processing and statutory documentation support, streamlining operational workflows and improving payroll accuracy across a distributed workforce.",
    client: "PAN-India Operations",
    service: "Payroll & Statutory Support",
  },
];

export function CaseStudies() {
  return (
    <section id="case-studies" className="bg-surface-page py-20 md:py-24">
      <Container>
        <Reveal>
          <div className="mb-12 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-9">
              <Kicker index="03" label="Case Studies" />
              <h2 className="mt-5 max-w-3xl text-[1.875rem] font-normal leading-[1.2] tracking-[-0.02em] text-ink md:text-[2.5rem]">
                Workforce solutions that{" "}
                <span className="font-semibold text-navy-900">deliver measurable impact.</span>
              </h2>
            </div>
            <div className="lg:col-span-3 lg:text-right">
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-teal-700 transition-colors hover:text-navy-900"
              >
                Explore solutions
                <Icon.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>

        <StaggerGroup className="grid gap-7 md:grid-cols-3">
          {CASES.map((c) => (
            <StaggerItem key={c.title} className="flex">
              <Link
                href={`/services/${c.slug}`}
                className="group flex w-full flex-col overflow-hidden rounded-[24px] border border-border-default bg-surface-subtle card-shadow-sm transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-1 hover:border-navy-900/30 hover:bg-white hover:card-shadow-md"
              >
                {/* 16:9 Project Photograph + Floating Impact Badge */}
                <div className="relative aspect-video w-full overflow-hidden border-b border-border-subtle bg-surface-dark">
                  <Image
                    src={c.image}
                    alt={c.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#151a1e]/75 via-[#151a1e]/15 to-transparent"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-navy-900/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-white backdrop-blur-xs">
                    {c.client}
                  </span>

                  <div className="absolute bottom-3.5 left-4 inline-flex items-center gap-1.5 rounded-[5px] bg-white/95 px-3 py-1.5 text-xs font-bold text-navy-900 backdrop-blur-xs card-shadow-sm">
                    <Icon.TrendingUp className="h-3.5 w-3.5 text-accent-600" />
                    <span>{c.impact}</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold leading-snug tracking-tight text-ink">
                      {c.title}
                    </h3>
                    <Icon.ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink-subtle transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-600" />
                  </div>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                    {c.desc}
                  </p>

                  <div className="mt-6 flex items-center gap-2 border-t border-border-default pt-4">
                    <Icon.Briefcase className="h-4 w-4 shrink-0 text-accent-600" />
                    <span className="text-xs font-semibold text-ink">{c.service}</span>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
