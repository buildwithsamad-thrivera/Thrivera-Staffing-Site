import { Container } from "@/components/ui/Container";
import { Marquee } from "@/components/ui/Marquee";
import { TRUST_LOGOS } from "@/lib/data";

export function TrustBar() {
  return (
    <section className="relative border-b border-slate-100 bg-white py-10">
      <Container>
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Trusted by leading Indian & global brands
        </p>
      </Container>
      <div className="mt-6">
        <Marquee>
          {TRUST_LOGOS.map((logo) => (
            <div
              key={logo}
              className="flex h-10 items-center whitespace-nowrap rounded-lg border border-slate-100 bg-white px-6 text-sm font-semibold text-slate-500"
            >
              {logo}
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}