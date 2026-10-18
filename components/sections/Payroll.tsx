import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PAYROLL_HIGHLIGHTS } from "@/lib/data";

export function Payroll() {
  return (
    <section id="payroll" className="relative bg-white py-24">
      <Container>
        <SectionHeading
          eyebrow="Payroll Management"
          title="Payroll built on technology and trust."
          description="A comprehensive, SaaS-driven payroll platform that ensures accuracy, compliance, and employee satisfaction."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PAYROLL_HIGHLIGHTS.map((p, i) => {
            const I = p.icon;
            return (
              <Reveal key={p.title} delay={i * 60}>
                <div className="group flex h-full gap-5 rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50/50 p-6 transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-lift">
                  <div className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <I className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.desc}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}