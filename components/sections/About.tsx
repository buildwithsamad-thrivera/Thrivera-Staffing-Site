import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";

const HIGHLIGHTS = [
  "Proven credentials with Indian & MNC clients",
  "Service, programs & payroll — fully managed",
  "Diverse industries and verticals",
  "Continuous process improvement as core value",
];

export function About() {
  return (
    <section id="about" className="relative bg-white py-24">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-3 rotate-2 rounded-3xl bg-gradient-to-br from-blue-100 to-cyan-50" />
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 to-blue-950 p-10 shadow-lift">
                <div className="absolute inset-0 grid-bg-dark opacity-40" />
                <div className="relative">
                  <Icon.Handshake className="h-14 w-14 text-cyan-400" />
                  <p className="mt-6 text-2xl font-semibold leading-snug text-white">
                    "Continuous improvement of systems and processes is a key business value."
                  </p>
                  <p className="mt-6 text-sm text-blue-200/70">— Thrivera Operating Principle</p>

                  <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                    <div>
                      <p className="text-3xl font-bold text-white">2011</p>
                      <p className="mt-1 text-xs uppercase tracking-wider text-blue-200/70">Established</p>
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-white">PAN</p>
                      <p className="mt-1 text-xs uppercase tracking-wider text-blue-200/70">India Reach</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <Badge className="mb-5">About Thrivera</Badge>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-4xl">
              Your trusted workforce partner since 2011.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Thrivera (formerly OneSource Marketing Solution) has been resolving our clients&apos;
              manpower challenges across diverse industries and verticals — with reach into a
              variety of talent across the marketplace.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {HIGHLIGHTS.map((h) => (
                <div key={h} className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4">
                  <Icon.CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-500" />
                  <span className="text-sm font-medium text-slate-700">{h}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}