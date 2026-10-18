import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";

const PILLARS = [
  {
    n: "01",
    icon: Icon.Users,
    label: "Collaborative",
    title: "Collaborative Work Environment",
    desc: "Work shoulder-to-shoulder with recruiters, compliance experts, payroll specialists, and HR leaders — one team solving one problem together.",
  },
  {
    n: "02",
    icon: Icon.Sparkles,
    label: "Learning",
    title: "Continuous Learning Opportunities",
    desc: "Structured mentorship, hands-on exposure to complex mandates, and room to grow into specialist or leadership roles across functions.",
  },
  {
    n: "03",
    icon: Icon.Globe,
    label: "Exposure",
    title: "Exposure to Diverse Industries",
    desc: "Contribute to workforce programs for Retail, Logistics, Manufacturing, BFSI, E-commerce, Telecom, Healthcare, Aviation, and IT.",
  },
];

export function CareerPillars() {
  return (
    <section className="bg-white py-20 md:py-28">
      <Container>
        <div className="max-w-3xl">
          <Kicker index="02" label="Opportunities" />
          <h2 className="mt-5 text-3xl font-black leading-[1.1] tracking-tight text-navy-900 md:text-4xl">
            Opportunities That Help You Learn, Grow &amp; Succeed.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PILLARS.map((p) => {
            const I = p.icon;
            return (
              <div
                key={p.n}
                className="group relative flex flex-col overflow-hidden rounded-lg border border-navy-900/10 bg-cream-50 p-7 transition-all hover:-translate-y-1 hover:border-navy-900/20 hover:shadow-lift"
              >
                {/* Sky top accent bar */}
                <div className="absolute inset-x-0 top-0 h-1 bg-accent-500" />

                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-md bg-navy-900 text-white">
                    <I className="h-5 w-5" />
                  </span>
                  <span className="tabular text-xs font-bold text-navy-900/30">
                    {p.n}
                  </span>
                </div>

                <p className="mt-6 kicker text-accent-600">{p.label}</p>
                <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-navy-900">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-900/65">
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}