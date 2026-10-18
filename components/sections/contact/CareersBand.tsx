import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Container";

export function CareersBand() {
  return (
    <section className="border-t border-navy-900/10 bg-white py-10">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 rounded-lg bg-navy-950 px-6 py-5 md:flex-row md:px-8">
          <div className="flex items-center gap-4 text-center md:text-left">
            <span className="hidden h-10 w-10 flex-shrink-0 place-items-center rounded-md bg-accent-500 text-white md:grid">
              <Icon.Sparkles className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-white">
                Looking for a job instead?
              </p>
              <p className="mt-0.5 text-xs text-white/55">
                Join our talent pool — we review every resume we receive.
              </p>
            </div>
          </div>
          <Link
            href="/careers"
            className="group inline-flex items-center gap-2 rounded-md border border-white/15 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-accent-500 hover:bg-accent-500/10"
          >
            Explore careers
            <Icon.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </Container>
    </section>
  );
}