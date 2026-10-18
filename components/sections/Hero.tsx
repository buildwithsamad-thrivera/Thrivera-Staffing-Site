import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream-50">
      <div className="absolute inset-0 grid-lines opacity-60" />
      <Container className="relative">
        <div className="grid items-end gap-12 border-b border-navy-900/10 pb-16 pt-16 lg:grid-cols-12 lg:gap-16 lg:pt-20">
          {/* Left — editorial copy */}
          <div className="lg:col-span-7">
            <Kicker index="01" label="Enterprise Workforce Solutions" />

            <h1 className="mt-8 text-[2.75rem] font-black leading-[0.95] tracking-[-0.035em] text-navy-900 md:text-6xl lg:text-[4.5rem]">
              The staffing partner
              <br />
              behind India's most
              <br />
              <span className="relative inline-block">
                demanding enterprises.
                <span className="absolute -bottom-2 left-0 h-1.5 w-full bg-accent-500" />
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-navy-900/70">
              Since 2011, Thrivera has run recruitment, payroll, and statutory
              compliance for Indian and MNC clients — from a single executive hire
              to a 2,000-person distributed field force.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button href="/contact" variant="accent" size="lg">
                Request a Proposal <Icon.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button href="/case-studies" variant="outline" size="lg">
                See Client Results
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-6 text-xs text-navy-900/55">
              <span className="flex items-center gap-2">
                <Icon.CheckCircle className="h-4 w-4 text-brand-600" />
                ISO-grade compliance
              </span>
              <span className="flex items-center gap-2">
                <Icon.CheckCircle className="h-4 w-4 text-brand-600" />
                PAN-India coverage
              </span>
              <span className="flex items-center gap-2">
                <Icon.CheckCircle className="h-4 w-4 text-brand-600" />
                24×7 senior support
              </span>
            </div>
          </div>

          {/* Right — image + KPI stack */}
          <div className="lg:col-span-5">
            <div className="relative">
              {/* Photo panel — swap <img> for next/image with a real asset */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-navy-900">
                <img
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80"
                  alt="Enterprise workforce in a modern office"
                  className="h-full w-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-transparent" />

                {/* KPI block bottom-left */}
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="grid grid-cols-3 gap-px overflow-hidden rounded-md bg-white/10 backdrop-blur">
                    {[
                      { k: "14+",  v: "Years" },
                      { k: "500+", v: "Clients" },
                      { k: "100%", v: "Compliance" },
                    ].map((s) => (
                      <div key={s.v} className="bg-navy-950/50 px-3 py-3 text-center">
                        <p className="text-xl font-black tabular text-white">{s.k}</p>
                        <p className="kicker mt-0.5 text-[.55rem] text-white/60">{s.v}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating accent tag */}
              <div className="absolute -left-4 top-8 hidden rounded-md bg-accent-500 px-3 py-2 shadow-lg md:block">
                <p className="kicker text-[.55rem] text-navy-950">Est. 2011</p>
                <p className="text-xs font-bold text-navy-950">14+ years</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}