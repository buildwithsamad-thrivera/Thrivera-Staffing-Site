import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";

export function CareersBand() {
  return (
    <section className="border-t border-border-default bg-surface-page py-12">
      <Container>
        <div className="flex flex-col items-center justify-between gap-5 rounded-[24px] bg-surface-dark px-7 py-6 text-white md:flex-row md:px-10">
          <div className="flex items-center gap-4 text-center md:text-left">
            <span className="hidden h-11 w-11 shrink-0 place-items-center rounded-[10px] bg-accent-500 text-white md:grid">
              <Icon.Sparkles className="h-5 w-5" />
            </span>
            <div>
              <p className="text-base font-bold text-white">
                Looking for a job instead?
              </p>
              <p className="mt-0.5 text-sm text-white/65">
                Join our talent pool — we review every resume we receive.
              </p>
            </div>
          </div>
          <Link
            href="/careers"
            className="group inline-flex items-center gap-2 rounded-[2px] border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-ink"
          >
            Explore careers
            <Icon.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
