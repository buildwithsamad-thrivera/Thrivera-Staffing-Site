import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";

const CASES = [
  {
    slug: "corporate-bulk-hiring",
    title: "Corporate Bulk Hiring & Workforce Deployment",
    desc: "We successfully managed large-scale hiring and deployment for a fast-growing enterprise, ensuring timely onboarding, compliance adherence, and seamless workforce operations across multiple locations.",
    client: "Enterprise Organization",
    service: "Staffing Solutions",
  },
  {
    slug: "executive-leadership-hiring",
    title: "Executive & Leadership Hiring Program",
    desc: "Delivered strategic leadership hiring by identifying, assessing, and onboarding senior professionals aligned with the client's business vision and culture.",
    client: "Mid-to-Large Enterprise",
    service: "Permanent Hiring & Executive Search",
  },
  {
    slug: "payroll-compliance-management",
    title: "Payroll & Statutory Compliance Management",
    desc: "Implemented end-to-end payroll processing and statutory compliance support, reducing compliance risks and improving payroll accuracy across a distributed workforce.",
    client: "PAN-India Operations",
    service: "Payroll & Compliance Services",
  },
];

export function CaseStudies() {
  return (
    <section className="border-t border-navy-900/10 bg-white py-20 md:py-28">
      <Container>
        <div className="mb-14 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-9">
            <Kicker index="03" label="Case Studies" />
            <h2 className="mt-5 max-w-3xl text-3xl font-black leading-[1.1] tracking-tight text-navy-900 md:text-4xl">
              Workforce solutions that deliver measurable impact.
            </h2>
          </div>
          <div className="lg:col-span-3 lg:text-right">
            <Link
              href="/case-studies"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-800"
            >
              View all case studies
              <Icon.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {CASES.map((c) => (
            <Link
              key={c.slug}
              href={`/case-studies/${c.slug}`}
              className="group flex flex-col rounded-lg border border-navy-900/10 bg-cream-50 p-7 transition-all hover:-translate-y-1 hover:border-navy-900/20 hover:shadow-lift"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-navy-900 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  {c.client}
                </span>
                <Icon.ArrowUpRight className="h-4 w-4 text-navy-900/30 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-600" />
              </div>
              <h3 className="mt-6 text-lg font-bold leading-snug tracking-tight text-navy-900">
                {c.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-900/65">
                {c.desc}
              </p>
              <div className="mt-6 flex items-center gap-2 border-t border-navy-900/10 pt-4">
                <Icon.Briefcase className="h-3.5 w-3.5 text-accent-600" />
                <span className="text-xs font-semibold text-navy-900/70">{c.service}</span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}