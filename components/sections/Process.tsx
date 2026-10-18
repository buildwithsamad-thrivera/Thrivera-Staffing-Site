import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/icons";
import { PROCESS_STEPS, TIMELINES } from "@/lib/data";

export function Process() {
  return (
    <section id="process" className="relative bg-slate-50 py-24">
      <Container>
        <SectionHeading
          eyebrow="How We Work"
          title="A streamlined, transparent recruitment process."
          description="From requisition to deployment — engineered to deliver quality talent quickly and predictably."
        />

        <div className="relative grid gap-6 md:grid-cols-3">
          {PROCESS_STEPS.map((s, i) => (
            <Reveal key={s.step} delay={i * 100}>
              <div className="relative h-full rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
                <div className="flex items-center gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-blue-50 font-bold text-blue-700">
                    {s.step}
                  </span>
                  <h3 className="text-xl font-semibold text-slate-900">{s.title}</h3>
                </div>
                <ul className="mt-6 space-y-3">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <Icon.Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-500" />
                      {it}
                    </li>
                  ))}
                </ul>
                {i < PROCESS_STEPS.length - 1 && (
                  <Icon.ArrowRight className="absolute -right-4 top-1/2 hidden h-7 w-7 -translate-y-1/2 rounded-full bg-white p-1.5 text-blue-300 shadow-soft md:block" />
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
          <div className="grid gap-px bg-slate-200 sm:grid-cols-3">
            <div className="bg-white p-6 sm:col-span-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-slate-900">Executive mandate timelines</h3>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">Turn Around Time</span>
              </div>
            </div>
            {TIMELINES.map((t) => (
              <div key={t.volume} className="bg-white p-8 text-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{t.label}</p>
                <p className="mt-2 text-3xl font-bold text-slate-900">{t.volume}</p>
                <div className="mx-auto my-4 h-px w-16 bg-blue-100" />
                <p className="text-2xl font-bold text-blue-600">{t.tat}</p>
                <p className="mt-1 text-xs font-medium text-slate-500">{t.tatLabel}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}