import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/icons";
import { SERVICES } from "@/lib/data";

export function Services() {
  const [feature1, feature2, ...rest] = SERVICES;

  return (
    <section id="services" className="relative bg-slate-50 py-24">
      <Container>
        <SectionHeading
          eyebrow="Our Services"
          title="Comprehensive workforce solutions, end to end."
          description="From recruitment to payroll, statutory compliance to digital onboarding — one accountable partner for your entire workforce lifecycle."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Feature tile 1 */}
          <Reveal className="lg:col-span-7" delay={0}>
            <FeatureCard {...feature1} dark />
          </Reveal>

          {/* Feature tile 2 */}
          <Reveal className="lg:col-span-5" delay={100}>
            <FeatureCard {...feature2} accent />
          </Reveal>

          {/* Regular tiles */}
          {rest.map((s, i) => (
            <Reveal key={s.title} className="lg:col-span-3 md:col-span-6" delay={200 + i * 60}>
              <RegularCard {...s} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function FeatureCard({ icon: I, title, desc, tag, dark, accent }: any) {
  const bg = dark
    ? "bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 text-white"
    : "bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 text-white";
  return (
    <div className={`group relative h-full overflow-hidden rounded-3xl ${bg} p-8 shadow-lift md:p-10`}>
      <div className="absolute inset-0 grid-bg-dark opacity-40" />
      <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-3xl transition-transform duration-500 group-hover:scale-125" />
      <div className="relative flex h-full flex-col">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15 backdrop-blur">
            <I className="h-6 w-6 text-white" />
          </div>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white/80">{tag}</span>
        </div>
        <h3 className="mt-6 text-2xl font-bold leading-tight md:text-3xl">{title}</h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">{desc}</p>
        <div className="mt-auto pt-8">
          <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-white">
            Learn more <Icon.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </div>
  );
}

function RegularCard({ icon: I, title, desc }: any) {
  return (
    <div className="group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lift">
      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-100">
        <I className="h-6 w-6" />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
    </div>
  );
}