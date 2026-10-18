import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { WHY_DIFFERENT } from "@/lib/data";

export function WhyDifferent() {
  return (
    <section id="why-us" className="relative bg-white py-24">
      <Container>
        <SectionHeading
          eyebrow="Why Thrivera"
          title="We go beyond traditional staffing."
          description="Value, reliability, and results — engineered into every mandate we take on."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {WHY_DIFFERENT.map((w, i) => {
            const I = w.icon;
            return (
              <Reveal key={w.title} delay={i * 70}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 transition-all hover:border-blue-200 hover:shadow-lift">
                  <div className="flex items-start justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-lift">
                      <I className="h-6 w-6" />
                    </div>
                    <span className="text-4xl font-bold text-slate-100 transition-colors group-hover:text-blue-100">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{w.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}