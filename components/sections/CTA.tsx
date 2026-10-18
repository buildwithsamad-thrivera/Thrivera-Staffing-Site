import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/icons";

export function CTA() {
  return (
    <section id="contact" className="relative overflow-hidden bg-slate-950 py-24 text-white">
      <div className="absolute inset-0 grid-bg-dark opacity-40" />
      <div className="absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full bg-blue-600/30 blur-[120px]" />
      <div className="absolute -bottom-32 right-1/4 h-[420px] w-[420px] rounded-full bg-cyan-500/20 blur-[120px]" />

      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-blue-200 backdrop-blur">
            <Icon.Sparkles className="h-3.5 w-3.5" />
            Let&apos;s build your workforce
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight md:text-5xl">
            Ready to transform your <span className="text-gradient">workforce?</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-blue-100/80">
            Let&apos;s talk about your manpower challenges. Get a tailored proposal within 48 hours.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button href="mailto:ashesh@thrivera.in" size="lg" variant="primary">
              Contact Us <Icon.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button href="tel:+919899520000" size="lg" variant="ghost" className="border-white/15 text-white hover:bg-white/5 hover:border-white/25">
              Call 98995 20000
            </Button>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {[
              { I: Icon.Zap,        t: "3–5 day TAT",   s: "Executive mandates" },
              { I: Icon.Shield,     t: "100% compliant", s: "PAN India" },
              { I: Icon.Headphones, t: "24×7 support",   s: "Senior team" },
            ].map(({ I, t, s }, i) => (
              <div key={i} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur text-left">
                <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl bg-blue-500/20 text-blue-300 ring-1 ring-blue-400/30">
                  <I className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t}</p>
                  <p className="text-[11px] text-blue-200/70">{s}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}