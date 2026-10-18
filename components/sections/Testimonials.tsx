import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/icons";
import { TESTIMONIALS } from "@/lib/data";

export function Testimonials() {
  return (
    <section className="relative bg-slate-50 py-24">
      <Container>
        <SectionHeading
          eyebrow="Client Voices"
          title="Trusted by teams that can't afford to miss."
          description="A snapshot of what our clients say about working with Thrivera."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <div className="relative flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-soft">
                <Icon.Quote className="h-8 w-8 text-blue-100" />
                <div className="mt-4 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Icon.Star key={k} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mt-5 flex-1 text-sm leading-relaxed text-slate-700">"{t.quote}"</p>
                <div className="mt-6 border-t border-slate-100 pt-5">
                  <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.company}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}