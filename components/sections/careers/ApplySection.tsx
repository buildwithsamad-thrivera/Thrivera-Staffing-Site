import { Container } from "@/components/ui/Container";
import { CareerForm } from "./CareerForm";
import { HowWeHire } from "./HowWeHire";

export function ApplySection() {
  return (
    <section
      id="apply"
      className="border-t border-border-default bg-surface-subtle py-20 md:py-24"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <CareerForm />
          </div>
          <div className="lg:col-span-5">
            <HowWeHire />
          </div>
        </div>
      </Container>
    </section>
  );
}
