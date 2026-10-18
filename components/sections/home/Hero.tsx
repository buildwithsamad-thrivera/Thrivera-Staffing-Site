import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream-50">
      <div className="absolute inset-0 grid-lines opacity-60" />
      <div className="absolute -top-32 right-1/3 h-[500px] w-[500px] rounded-full bg-accent-500/8 blur-[120px]" />

      <Container className="relative">
        <div className="grid items-center gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
          {/* Left */}
          <div className="lg:col-span-7">
            <Kicker label="Since 2018 · PAN-India Workforce Solutions" />

            <h1 className="mt-8 text-[2.5rem] font-black leading-[1.02] tracking-[-0.035em] text-navy-900 md:text-6xl lg:text-[4rem]">
              Powering businesses with{" "}
              <span className="text-brand-700">agile, compliant</span>{" "}
              & technology-driven workforce solutions.
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-navy-900/70">
              Thrivera helps organizations build flexible, compliant, and high-performing teams
              across India — through staffing, payroll, compliance, and digital HR solutions.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="/contact" variant="accent" size="lg">
                Talk to Our Experts{" "}
                <Icon.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button href="/services" variant="outline" size="lg">
                Explore Services
              </Button>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-navy-900/55">
              <span className="flex items-center gap-2">
                <Icon.CheckCircle className="h-4 w-4 text-brand-600" /> PAN-India coverage
              </span>
              <span className="flex items-center gap-2">
                <Icon.CheckCircle className="h-4 w-4 text-brand-600" /> 100% statutory compliance
              </span>
              <span className="flex items-center gap-2">
                <Icon.CheckCircle className="h-4 w-4 text-brand-600" /> 24×7 senior support
              </span>
            </div>
          </div>

          {/* Right — photo + badges */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80"
                  alt="Enterprise workforce team collaborating"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/65 via-transparent to-transparent" />
              </div>

                {/* Since 2018 badge */}
                <div className="absolute -left-4 top-8 hidden rounded-md bg-accent-500 px-3.5 py-2 shadow-lg md:block">
                <p className="kicker text-[.5rem] text-white/70">Since</p>
                <p className="text-sm font-black text-white">2018</p>
                </div>

              {/* Bottom glass card */}
              <div className="absolute inset-x-4 bottom-4 rounded-md bg-white p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-md bg-navy-900 text-white">
                    <Icon.Shield className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-navy-900">Enterprise-grade compliance</p>
                    <p className="text-[10px] text-navy-900/60">CLRA · EPF · ESIC · PAN-India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}