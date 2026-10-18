import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { INDUSTRIES } from "@/lib/data";

export function Industries() {
  return (
    <section id="industries" className="relative bg-white py-24">
      <Container>
        <SectionHeading
          eyebrow="Industry Footprint"
          title="Serving India's most demanding industries."
          description="Proven credentials across Indian and MNC clients in six major verticals."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, i) => {
            const I = ind.icon;
            return (
              <Reveal key={ind.name} delay={i * 60}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-lift">
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-blue-50 opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="relative">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-slate-900 to-blue-950 text-white">
                      <I className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-slate-900">{ind.name}</h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {ind.partners.map((p) => (
                        <span key={p} className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                          {p}
                        </span>
                      ))}
                    </div>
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