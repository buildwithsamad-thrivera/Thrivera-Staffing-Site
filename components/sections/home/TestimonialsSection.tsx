import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { Icon } from "@/components/icons";

const TESTIMONIALS = [
  {
    quote:
      "Thrivera helped us scale our workforce across multiple locations while ensuring complete statutory compliance. Their structured approach and responsiveness made them a dependable long-term partner.",
    name: "HR Head",
    role: "National Logistics Company",
  },
  {
    quote:
      "From bulk hiring to payroll management, Thrivera handled our workforce operations seamlessly. Their technology-driven processes significantly improved visibility and turnaround time.",
    name: "Operations Manager",
    role: "Retail & FMCG Enterprise",
  },
  {
    quote:
      "The Thrivera team demonstrated strong expertise in permanent hiring and leadership recruitment. Every hire was well-aligned with our business requirements and culture.",
    name: "Talent Acquisition Lead",
    role: "IT & Services Organization",
  },
];

export function TestimonialsSection() {
  return (
    <section className="border-t border-navy-900/10 bg-cream-50 py-20 md:py-28">
      <Container>
        <div className="mb-14 max-w-3xl">
          <Kicker index="04" label="Testimonials" />
          <h2 className="mt-5 text-3xl font-black leading-[1.1] tracking-tight text-navy-900 md:text-4xl">
            What our clients say about working with Thrivera.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="relative flex h-full flex-col rounded-lg border border-navy-900/10 bg-white p-7"
            >
              <Icon.Quote className="h-8 w-8 text-accent-500/40" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-navy-900/75">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-navy-900/10 pt-5">
                <p className="text-sm font-bold text-navy-900">{t.name}</p>
                <p className="mt-0.5 text-xs text-navy-900/55">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}