import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Marquee } from "@/components/ui/Marquee";

const STATS = [
  { k: "85+", l: "Active Workforce Engagements", sub: "Across India" },
  { k: "72%", l: "Client Satisfaction Rate",      sub: "Renewal & referral" },
  { k: "96%", l: "Statutory Compliance Score",    sub: "PAN-India" },
];

const LOGOS = [
  "Mitsubishi Electric", "Carrier", "Midea", "Daikin", "Blue Star", "O General",
  "Electrolux", "Blowhot", "Britannia", "Paras", "Tata Consumer Products",
  "Tata Communications", "Airtel Business", "HP", "Kaff", "Lenovo", "Dell",
];

export function TrustBand() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-16 md:py-20">
      <div className="absolute inset-0 grid-lines-dark" />
      <div className="absolute -top-32 left-1/4 h-[400px] w-[400px] rounded-full bg-brand-700/25 blur-[120px]" />
      <div className="absolute -bottom-32 right-1/4 h-[400px] w-[400px] rounded-full bg-accent-500/10 blur-[120px]" />

      <Container className="relative">
        <Kicker label="Trusted Clients & Partners" dark className="mb-10" />

        <div className="grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/10">
          {STATS.map((s) => (
            <div key={s.l} className="md:px-8 md:first:pl-0 md:last:pr-0">
              <p className="text-5xl font-black tabular leading-none text-white md:text-6xl">
                {s.k}
              </p>
              <p className="mt-4 text-sm font-semibold text-white">{s.l}</p>
              <p className="mt-1 text-xs text-white/50">{s.sub}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <p className="kicker mb-6 text-center text-white/40">Enterprises we serve</p>
          <Marquee speed={55}>
            {LOGOS.map((l) => (
              <div
                key={l}
                className="whitespace-nowrap text-sm font-bold tracking-tight text-white/25"
              >
                {l}
              </div>
            ))}
          </Marquee>
        </div>
      </Container>
    </section>
  );
}