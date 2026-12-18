import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

const PILLARS = [
  {
    n: "01",
    icon: Icon.Users,
    label: "Collaborative",
    title: "Collaborative Work Environment",
    desc: "Work shoulder-to-shoulder with recruiters, statutory support specialists, payroll teams, and HR leaders — one team solving one problem together.",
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
    <section className="bg-surface-page py-20 md:py-24">
      <Container>
        <Reveal className="max-w-3xl">
          <Kicker index="02" label="Opportunities" />
          <h2 className="mt-5 text-[1.875rem] font-normal leading-[1.2] tracking-[-0.02em] text-ink md:text-[2.5rem]">
            Opportunities That Help You{" "}
            <span className="font-semibold text-navy-900">
              Learn, Grow &amp; Succeed.
            </span>
          </h2>
        </Reveal>

        <StaggerGroup className="mt-12 grid gap-6 md:grid-cols-3">
          {PILLARS.map((p) => {
            const I = p.icon;
            return (
              <StaggerItem key={p.n} className="flex">
                <div className="relative flex w-full flex-col overflow-hidden rounded-[24px] border border-border-default bg-surface-subtle p-7 card-shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-navy-900/30 hover:bg-white hover:card-shadow-md md:p-8">
                  <div className="absolute inset-x-0 top-0 h-1 bg-accent-500" />

                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-[10px] bg-navy-900 text-white">
                      <I className="h-5 w-5" />
                    </span>
                    <span className="tabular text-xs font-bold text-ink-subtle">
                      {p.n}
                    </span>
                  </div>

                  <p className="mt-6 kicker text-[11px] text-accent-600">{p.label}</p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {p.desc}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}
