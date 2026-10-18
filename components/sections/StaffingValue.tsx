import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/icons";
import { STAFFING_VALUE, END_TO_END_STAFFING, DIGITAL_FEATURES } from "@/lib/data";

export function StaffingValue() {
  return (
    <section className="relative bg-slate-50 py-24">
      <Container>
        <SectionHeading
          eyebrow="Value Proposition"
          title="Staffing that delivers measurable value."
          description="Proven methodologies, digital-first operations, and end-to-end ownership of the workforce lifecycle."
        />

        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
              <h3 className="text-xl font-semibold text-slate-900">Mandates from Client</h3>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  { I: Icon.Briefcase, label: "Sourcing" },
                  { I: Icon.Users,     label: "Transfer of Employees" },
                ].map(({ I, label }) => (
                  <div key={label} className="rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 p-5 text-white shadow-lift">
                    <I className="h-7 w-7" />
                    <p className="mt-3 text-sm font-semibold">{label}</p>
                  </div>
                ))}
              </div>
              <ul className="mt-6 space-y-3">
                {STAFFING_VALUE.map((v) => (
                  <li key={v} className="flex items-start gap-3 text-sm text-slate-700">
                    <Icon.CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
                    {v}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={100}>
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
              <h3 className="text-xl font-semibold text-slate-900">End-to-end staffing process</h3>
              <ol className="mt-6 space-y-2">
                {END_TO_END_STAFFING.map((step, i) => (
                  <li key={step} className="flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50/60 p-3 transition-colors hover:border-blue-200 hover:bg-blue-50/40">
                    <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-blue-600 text-xs font-bold text-white">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-medium text-slate-800">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>

        <div className="mt-20">
          <div className="mb-10 text-center">
            <h3 className="text-2xl font-bold text-slate-900">
              Digital. Integrated. <span className="text-gradient">Intelligent.</span>
            </h3>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {DIGITAL_FEATURES.map((f, i) => {
              const I = f.icon;
              return (
                <Reveal key={f.title} delay={i * 60}>
                  <div className="group flex h-full gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-lift">
                    <div className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                      <I className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">{f.title}</h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{f.desc}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}