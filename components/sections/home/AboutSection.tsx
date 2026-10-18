import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Button } from "@/components/ui/Button";

const PILLARS = [
  { icon: Icon.Shield,     title: "Compliant",    desc: "Centralized compliance, legal panel, quarterly audits." },
  { icon: Icon.Zap,        title: "Agile",        desc: "Flexible staffing models built for scale and speed." },
  { icon: Icon.Smartphone, title: "Technology-led", desc: "Digital onboarding, in-house HRMS, self-service portals." },
];

export function AboutSection() {
  return (
    <section className="relative bg-white py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-12">
          {/* Image */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-3 -rotate-2 rounded-lg bg-cream-200" />
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80"
                  alt="Thrivera team working with enterprise clients"
                  className="aspect-[4/5] h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-6 -right-6 rounded-lg border border-navy-900/10 bg-white p-5 shadow-xl">
                <p className="kicker text-[.55rem] text-navy-900/50">Operating Since</p>
                <p className="mt-1 text-3xl font-black tabular text-navy-900">2018</p>
                <p className="text-[10px] text-navy-900/55">14+ enterprises</p>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div className="lg:col-span-7">
            <Kicker index="About" label="Thrivera" />

            <h2 className="mt-6 text-3xl font-black leading-[1.1] tracking-tight text-navy-900 md:text-4xl">
              Powering businesses with agile, compliant &amp; technology-driven workforce solutions.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-navy-900/70">
              <p>
                Thrivera is a workforce solutions and HR services company helping organizations
                build flexible, compliant, and high-performing teams across India. Since 2018,
                we have partnered with businesses to deliver reliable staffing, payroll, compliance,
                and digital HR solutions tailored to their operational needs.
              </p>
              <p>
                By combining deep people expertise, robust compliance frameworks, and technology-led
                platforms, we enable clients to gain better visibility, faster turnaround, and
                complete control over their workforce lifecycle.
              </p>
            </div>

            {/* Three pillars */}
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {PILLARS.map((p) => {
                const I = p.icon;
                return (
                  <div key={p.title} className="rounded-md border border-navy-900/10 bg-cream-50 p-4">
                    <I className="h-5 w-5 text-accent-600" />
                    <p className="mt-3 text-sm font-bold text-navy-900">{p.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-navy-900/60">{p.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <Button href="/about" variant="primary" size="lg">
                Learn More <Icon.ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}