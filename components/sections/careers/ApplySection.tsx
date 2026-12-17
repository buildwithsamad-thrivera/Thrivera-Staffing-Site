import { Container } from "@/components/ui/Container";
import { CareerForm } from "./CareerForm";
import { HowWeHire } from "./HowWeHire";
import type { SelectedJobOpening } from "./jobUtils";

interface ApplySectionProps {
  selectedJob?: SelectedJobOpening | null;
  onClearSelectedJob?: () => void;
}

export function ApplySection({
  selectedJob = null,
  onClearSelectedJob,
}: ApplySectionProps) {
  return (
    <section
      id="apply"
      className="border-t border-border-default bg-surface-subtle py-20 md:py-24"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div id="apply-form" className="scroll-mt-24 lg:col-span-7">
            <CareerForm
              selectedJob={selectedJob}
              onClearSelectedJob={onClearSelectedJob}
            />
          </div>
          <div className="lg:col-span-5">
            <HowWeHire />
          </div>
        </div>
      </Container>
    </section>
  );
}
