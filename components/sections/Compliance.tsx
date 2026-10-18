import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/icons";
import { COMPLIANCE_ACTS, COMPLIANCE_OUTCOMES } from "@/lib/data";

export function Compliance() {
  return (
    <section id="compliance" className="relative overflow-hidden bg-slate-950 py-24 text-white">
      <div className="absolute inset-0 grid-bg-dark opacity-40" />
      <div className="absolute -top-32 left-1/3 h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="absolute -bottom-32 right-1/4 h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[120px]" />

      <Container className="relative">
        <SectionHeading
          dark
          eyebrow="Legal Framework"
          title="100% compliance through a robust legal framework."
          description="A centralized compliance department, panel of top legal advisors, and quarterly risk audits ensure complete adherence across all states."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-500/20 text-blue-300 ring-1 ring-blue-400/30">
                  <Icon.Scale className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">Compliance & Risk Management</h3>
              </div>
              <ul className="mt-6 space-y-4">
                {[
                  "Centralized compliance department",
                  "Panel of best legal advisors",
                  "Internal risk assessment (monthly)",
                  "Thrivera risk audit — quarterly",
                  "Online compliance status reports",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm text-blue-100/85">
                    <Icon.CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-cyan-400" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-500/20 text-blue-300 ring-1 ring-blue-400/30">
                  <Icon.FileText className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">Acts Coverage</h3>
              </div>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {COMPLIANCE_ACTS.map((act) => (
                  <li key={act} className="rounded-xl border border-white/5 bg-white/[0.03] p-3 text-xs leading-relaxed text-blue-100/80">
                    {act}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COMPLIANCE_OUTCOMES.map((c, i) => {
            const I = c.icon;
            return (
              <Reveal key={c.text} delay={i * 70}>
                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                  <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-400/30">
                    <I className="h-5 w-5" />
                  </div>
                  <p className="text-sm font-medium text-blue-50">{c.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}