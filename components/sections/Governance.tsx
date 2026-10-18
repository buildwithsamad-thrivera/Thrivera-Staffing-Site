import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/icons";
import { GOVERNANCE } from "@/lib/data";

export function Governance() {
  return (
    <section className="relative bg-white py-24">
      <Container>
        <SectionHeading
          eyebrow="Governance Framework"
          title="Structured reviews. Clear accountability."
          description="A three-tier governance model ensuring clear communication, timely escalation, and continuous improvement."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {GOVERNANCE.map((g, i) => (
            <Reveal key={g.level} delay={i * 80}>
              <div className="relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50/50 p-7">
                <div className="absolute right-5 top-5 rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-700">
                  {g.cadence}
                </div>
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-lift">
                  <Icon.Target className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">{g.level}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{g.desc}</p>
                <ul className="mt-5 space-y-2">
                  {g.activities.map((a) => (
                    <li key={a} className="flex items-center gap-2 text-xs text-slate-700">
                      <Icon.CheckCircle className="h-3.5 w-3.5 text-blue-500" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-5">
          {[
            { I: Icon.Shield,     t: "Clear Roles & Responsibilities" },
            { I: Icon.Headphones, t: "Effective Communication" },
            { I: Icon.BarChart,   t: "Proactive Monitoring" },
            { I: Icon.Handshake,  t: "Issue Resolution" },
            { I: Icon.TrendingUp, t: "Continuous Improvement" },
          ].map(({ I, t }, i) => (
            <Reveal key={t} delay={i * 60}>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-soft">
                <div className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-600">
                  <I className="h-5 w-5" />
                </div>
                <p className="mt-3 text-xs font-medium text-slate-700">{t}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}