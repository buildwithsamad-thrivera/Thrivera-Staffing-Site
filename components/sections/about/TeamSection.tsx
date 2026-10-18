import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";

const TEAM = [
  {
    name: "Ethan Reynolds",
    role: "Chief Executive Officer",
    photo:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Sophia Lee",
    role: "Head of Recruitment",
    photo:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Daniel Carter",
    role: "HR Consultant",
    photo:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Olivia Martinez",
    role: "Acquisition Manager",
    photo:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
  },
];

export function TeamSection() {
  return (
    <section className="bg-white py-20 md:py-28">
      <Container>
        <div className="max-w-3xl">
          <Kicker index="03" label="Team" />
          <h2 className="mt-5 text-3xl font-black leading-[1.1] tracking-tight text-navy-900 md:text-4xl">
            Meet the experts behind our success.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-navy-900/65">
            Our leadership team brings together deep industry expertise, strong
            compliance knowledge, and a shared commitment to delivering reliable
            workforce solutions. With hands-on experience across staffing,
            recruitment, payroll, and HR operations, the Thrivera team works
            collaboratively to help clients build agile, compliant, and
            high-performing workforces.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m) => (
            <div key={m.name} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-navy-100">
                <img
                  src={m.photo}
                  alt={m.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/10 to-transparent" />

                {/* Overlay name block */}
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-base font-bold tracking-tight text-white">
                    {m.name}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-white/70">
                    {m.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}