import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";

const OFFICES = [
  {
    city: "Gurugram",
    label: "Headquarters",
    lines: [
      "DLF Corporate Greens",
      "Tower-1, Sector-74A",
      "Gurugram 122004, Haryana",
    ],
    mapsUrl: "https://maps.google.com/?q=DLF+Corporate+Greens+Gurugram",
  },
  {
    city: "Ahmedabad",
    label: "Office",
    lines: ["Ahmedabad", "Gujarat, India"],
    mapsUrl: "https://maps.google.com/?q=Ahmedabad+Gujarat",
  },
];

export function OfficeCards() {
  return (
    <section className="border-t border-navy-900/10 bg-cream-50 py-20 md:py-24">
      <Container>
        <div className="max-w-3xl">
          <Kicker index="03" label="Our Offices" />
          <h2 className="mt-5 text-3xl font-black leading-[1.1] tracking-tight text-navy-900 md:text-4xl">
            Visit us or drop by for a conversation.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-navy-900/65">
            Headquartered in Gurugram with PAN-India delivery capability — and a
            team on the ground in Ahmedabad.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {OFFICES.map((office) => (
            <div
              key={office.city}
              className="group overflow-hidden rounded-lg border border-navy-900/10 bg-white"
            >
              {/* Map placeholder — replace with an actual iframe or static map image */}
              <div className="relative aspect-[16/9] overflow-hidden bg-navy-900">
                <div className="absolute inset-0 grid-lines-dark opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-950 to-brand-700/30" />

                {/* Fake map pin grid */}
                <div className="absolute inset-0 opacity-40">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 30% 40%, rgba(56,189,248,.35) 0, transparent 25%), radial-gradient(circle at 70% 60%, rgba(37,99,235,.3) 0, transparent 30%)",
                    }}
                  />
                </div>

                <div className="absolute inset-0 grid place-items-center">
                  <span className="relative">
                    <span className="absolute -inset-4 animate-ping rounded-full bg-accent-500/20" />
                    <span className="relative grid h-12 w-12 place-items-center rounded-full bg-accent-500 text-white shadow-lg">
                      <Icon.MapPin className="h-6 w-6" />
                    </span>
                  </span>
                </div>

                <div className="absolute left-4 top-4 rounded-md bg-navy-950/60 px-2.5 py-1 backdrop-blur">
                  <p className="kicker text-[.5rem] text-white/70">{office.label}</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start justify-between gap-4 p-6">
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-navy-900">
                    {office.city}
                  </h3>
                  <div className="mt-2 space-y-0.5 text-sm text-navy-900/65">
                    {office.lines.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>
                <a
                  href={office.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex flex-shrink-0 items-center gap-1.5 rounded-md border border-navy-900/10 px-3 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-accent-500 hover:text-accent-600"
                >
                  Directions
                  <Icon.ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}