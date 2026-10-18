import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Kicker";
import { CareerForm } from "./CareerForm";
import { HowWeHire } from "./HowWeHire";

export function ApplySection() {
  return (
    <section
      id="apply"
      className="border-t border-navy-900/10 bg-cream-50 py-20 md:py-28"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Form (left, wider) */}
          <div className="lg:col-span-7">
            <CareerForm />
          </div>

          {/* Process (right, narrower) */}
          <div className="lg:col-span-5">
            <HowWeHire />
          </div>
        </div>
      </Container>
    </section>
  );
}