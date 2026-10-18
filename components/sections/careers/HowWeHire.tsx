import { Icon } from "@/components/icons";
import { Kicker } from "@/components/ui/Kicker";

const STEPS = [
  {
    n: "01",
    icon: Icon.FileText,
    title: "Apply",
    desc: "Submit your details and resume through the form.",
  },
  {
    n: "02",
    icon: Icon.FileCheck,
    title: "Review",
    desc: "Our talent team reviews every application carefully.",
  },
  {
    n: "03",
    icon: Icon.Users,
    title: "Connect",
    desc: "Shortlisted candidates meet with our hiring team.",
  },
  {
    n: "04",
    icon: Icon.CheckCircle,
    title: "Join",
    desc: "Structured onboarding to help you ramp up quickly.",
  },
];

export function HowWeHire() {
  return (
    <div>
      <Kicker index="03" label="How We Hire" />
      <h2 className="mt-5 text-2xl font-black leading-tight tracking-tight text-navy-900 md:text-3xl">
        A simple, transparent process.
      </h2>
      <p className="mt-4 text-sm leading-relaxed text-navy-900/65">
        No black holes, no ghosting. Every application is reviewed by a real
        person on our talent team.
      </p>

      <ol className="relative mt-10">
        {/* Vertical connector */}
        <div className="absolute left-5 top-3 bottom-3 w-px bg-navy-900/10" />

        {STEPS.map((s) => {
          const I = s.icon;
          return (
            <li key={s.n} className="relative flex gap-5 pb-8 last:pb-0">
              <span className="relative z-10 grid h-10 w-10 flex-shrink-0 place-items-center rounded-full border-2 border-white bg-navy-900 text-white shadow-sm">
                <I className="h-4 w-4" />
              </span>
              <div className="pt-1.5">
                <p className="tabular text-[10px] font-bold text-accent-600">
                  STEP {s.n}
                </p>
                <p className="mt-1 text-base font-bold tracking-tight text-navy-900">
                  {s.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-navy-900/65">
                  {s.desc}
                </p>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Backup contact */}
      <div className="mt-6 rounded-md border border-navy-900/10 bg-white p-5">
        <p className="kicker text-[.55rem] text-navy-900/50">Prefer email?</p>
        <p className="mt-1 text-sm text-navy-900/70">
          Send your resume directly to{" "}
          <a
            href="mailto:info@thrivera.in"
            className="font-semibold text-accent-600 underline-offset-2 hover:underline"
          >
            info@thrivera.in
          </a>
        </p>
      </div>
    </div>
  );
}