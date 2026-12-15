import { Container } from "@/components/ui/Container";
import { ContactForm } from "./ContactForm";
import { ContactDetails } from "./ContactDetails";

export function ContactMain() {
  return (
    <section className="bg-surface-page py-20 md:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <div className="lg:col-span-5">
            <ContactDetails />
          </div>
        </div>
      </Container>
    </section>
  );
}
