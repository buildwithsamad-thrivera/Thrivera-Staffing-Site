import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/icons";

export function HomeCTA() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 md:py-24">
      <div className="absolute inset-0 grid-lines-dark" />
      <div className="absolute -top-40 left-1/4 h-[420px] w-[420px] rounded-full bg-brand-700/25 blur-[120px]" />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="kicker text-accent-400">Get in touch</p>
            <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-white md:text-5xl">
              Tell us your manpower challenge.
              <br />
              <span className="text-white/40">We'll respond in 48 hours.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pl-12">
            <div className="space-y-4">
              <Button href="/contact" variant="accent" size="lg" className="w-full justify-between">
                Request a Proposal <Icon.ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="tel:+919899520000" variant="outline" size="lg" className="w-full justify-between border-white/20 text-white hover:bg-white hover:text-navy-900">
                Call +91 98995 20000 <Icon.Smartphone className="h-4 w-4" />
              </Button>
              <div className="pt-4">
                <p className="kicker text-white/40">Or email</p>
                <p className="mt-2 text-sm text-white/80">ashesh@thrivera.in</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}