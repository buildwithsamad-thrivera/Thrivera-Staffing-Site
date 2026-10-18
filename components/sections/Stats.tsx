import { Container } from "@/components/ui/Container";
import { Counter } from "@/components/ui/Counter";
import { STATS } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";

export function Stats() {
  return (
    <section className="relative bg-slate-50 py-20">
      <Container>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift">
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-blue-50 opacity-0 transition-opacity group-hover:opacity-100" />
                <p className="relative text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="relative mt-3 text-sm font-medium text-slate-500">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}