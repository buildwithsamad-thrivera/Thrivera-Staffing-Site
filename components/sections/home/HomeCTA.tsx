import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/icons";

export function HomeCTA() {
  return (
    <section className="relative overflow-hidden bg-surface-dark py-20 text-white md:py-24">
      {/* Subtle architectural/workforce backdrop */}
      <Image
        src="/images/cta-backdrop.jpg"
        alt=""
        fill
        loading="lazy"
        sizes="100vw"
        className="object-cover object-center opacity-20 mix-blend-luminosity"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0c1f4a]/90 via-[#151a1e]/85 to-[#151a1e]/90"
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="kicker text-accent-400">Get in touch</p>
            <h2 className="mt-4 text-[2rem] font-normal leading-[1.15] tracking-[-0.02em] text-white md:text-[2.75rem]">
              <span className="font-semibold">Tell us your manpower challenge.</span>
              <br />
              <span className="text-white/70">We&apos;ll respond in 48 hours.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pl-8">
            <div className="space-y-3.5 rounded-[24px] border border-white/15 bg-white/5 p-6 backdrop-blur-md">
              <Button href="/contact" variant="accent" size="lg" className="w-full justify-between">
                Request a Proposal
                <Icon.ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                href="tel:+9101245180939"
                variant="outline-dark"
                size="lg"
                className="w-full justify-between"
              >
                Call +91 0124 5180939
                <Icon.Smartphone className="h-4 w-4" />
              </Button>
              <div className="flex items-center justify-between pt-2 text-sm">
                <span className="kicker text-[11px] text-white/55">Or email directly</span>
                <a
                  href="mailto:info@thrivera.in"
                  className="font-medium text-accent-300 transition-colors hover:text-white"
                >
                  info@thrivera.in
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
