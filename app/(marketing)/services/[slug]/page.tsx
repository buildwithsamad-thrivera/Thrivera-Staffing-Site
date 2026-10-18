import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/icons";

type Service = {
  slug: string;
  title: string;
  tagline: string;
  intro: string;
  deliverables: string[];
  outcomes: { k: string; v: string }[];
  process: { n: string; t: string; d: string }[];
};

const SERVICES: Service[] = [
  {
    slug: "recruitment",
    title: "Recruitment Solutions",
    tagline: "Executive to bulk hiring — pan-India, in days.",
    intro:
      "End-to-end recruitment for large enterprises, SMBs, channel partners, B2C and retail. We deliver qualified leads and sales closure across sectors, with a minimum 1:3 CV-to-vacancy ratio on every mandate.",
    deliverables: [
      "Requisition management & JD finalization",
      "Manpower planning and mandate approvals",
      "Sourcing, screening and shortlisting",
      "Client interviews and offer management",
      "Executive, mid-management and bulk hiring",
    ],
    outcomes: [
      { k: "3–5", v: "Day TAT (5–10 resources)" },
      { k: "1:3", v: "Minimum CV ratio" },
      { k: "PAN", v: "India coverage" },
    ],
    process: [
      { n: "01", t: "Requisition",   d: "JD finalization, mandate sign-off, kick-off meeting." },
      { n: "02", t: "Sourcing",      d: "Screening, shortlisting, and 1:3+ CV submission." },
      { n: "03", t: "Selection",     d: "Client interview coordination through offer rollout." },
      { n: "04", t: "Deployment",    d: "Onboarding, statutory compliance, and payroll activation." },
    ],
  },
  // ...5 more services
];

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  return { title: s?.title ?? "Service", description: s?.intro };
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();

  return (
    <>
      {/* Breadcrumb + Header */}
      <section className="border-b border-navy-900/10 bg-cream-50 pt-14 pb-16 md:pt-20 md:pb-24">
        <Container>
          <nav className="mb-8 flex items-center gap-2 text-xs text-navy-900/50">
            <a href="/" className="hover:text-navy-900">Home</a>
            <span>/</span>
            <a href="/services" className="hover:text-navy-900">Services</a>
            <span>/</span>
            <span className="text-navy-900">{s.title}</span>
          </nav>

          <Kicker index="01" label="Service" />
          <h1 className="mt-6 max-w-3xl text-4xl font-black leading-[1.05] tracking-tight text-navy-900 md:text-6xl">
            {s.title}
          </h1>
          <p className="mt-4 text-xl text-navy-900/60 md:text-2xl">{s.tagline}</p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/contact" variant="accent" size="lg">
              Request Proposal <Icon.ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/case-studies" variant="outline" size="lg">See Client Results</Button>
          </div>
        </Container>
      </section>

      {/* Intro + Deliverables */}
      <section className="bg-white py-20">
        <Container>
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Kicker label="Overview" />
              <p className="mt-6 text-lg leading-relaxed text-navy-900/75">{s.intro}</p>
            </div>
            <div className="lg:col-span-7">
              <Kicker label="What's included" />
              <ul className="mt-6 divide-y divide-navy-900/10 border-y border-navy-900/10">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-4 py-4">
                    <Icon.Check className="mt-1 h-4 w-4 flex-shrink-0 text-accent-500" />
                    <span className="text-sm font-medium text-navy-900">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Outcomes band */}
      <section className="border-y border-navy-900/10 bg-navy-950 py-16">
        <Container>
          <div className="grid gap-8 md:grid-cols-3">
            {s.outcomes.map((o) => (
              <div key={o.v} className="border-l-2 border-accent-500/60 pl-6">
                <p className="text-4xl font-black tabular text-white">{o.k}</p>
                <p className="mt-2 text-sm text-white/60">{o.v}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="bg-cream-50 py-20">
        <Container>
          <Kicker index="02" label="How it runs" className="mb-10" />
          <div className="grid gap-px overflow-hidden rounded-md border border-navy-900/10 bg-navy-900/10 md:grid-cols-4">
            {s.process.map((p) => (
              <div key={p.n} className="bg-white p-7">
                <p className="tabular text-3xl font-black text-accent-500">{p.n}</p>
                <p className="mt-5 text-base font-bold text-navy-900">{p.t}</p>
                <p className="mt-2 text-sm text-navy-900/60">{p.d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Related services */}
      <section className="border-t border-navy-900/10 bg-white py-20">
        <Container>
          <div className="mb-10 flex items-end justify-between">
            <h2 className="text-2xl font-black tracking-tight text-navy-900">Other services</h2>
            <a href="/services" className="text-sm font-semibold text-brand-700 hover:text-brand-800">View all →</a>
          </div>
          <div className="grid gap-px overflow-hidden rounded-md border border-navy-900/10 bg-navy-900/10 md:grid-cols-3">
            {SERVICES.filter((x) => x.slug !== s.slug).slice(0, 3).map((x) => (
              <a
                key={x.slug}
                href={`/services/${x.slug}`}
                className="group bg-white p-7 transition-colors hover:bg-cream-50"
              >
                <p className="text-lg font-bold text-navy-900 group-hover:text-brand-700">{x.title}</p>
                <p className="mt-2 text-sm text-navy-900/55">{x.tagline}</p>
              </a>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}