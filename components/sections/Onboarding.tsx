import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/icons";

export function Onboarding() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <Badge className="mb-5">E-Onboarding</Badge>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-4xl">
              Secure, verified digital onboarding.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Paperless, OTP-verified workflows that get new joiners productive on day one —
              with Aadhaar & PAN validation, UAN-linked document upload, and auto-generated offer letters.
            </p>

            <div className="mt-8 space-y-3">
              {[
                "Mobile verification with Aadhaar & PAN",
                "Document upload through UAN / PF portal",
                "Offer & appointment letters via auto-mailer",
                "Faster turnaround with digital-first approach",
              ].map((t) => (
                <div key={t} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                  <Icon.CheckCircle className="h-5 w-5 flex-shrink-0 text-emerald-500" />
                  <span className="text-sm font-medium text-slate-700">{t}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-blue-200/60 to-cyan-100/60 blur-3xl" />

              <div className="relative grid grid-cols-2 gap-4">
                <PhoneMock>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-600">E-Onboarding</p>
                  <p className="mt-2 text-sm font-semibold text-slate-900">Verify your information</p>
                  <p className="mt-1 text-[10px] text-slate-500">Submit documents to process onboarding</p>

                  <div className="mt-4 space-y-2">
                    {["Aadhaar Number", "Mobile Number", "PAN Number"].map((label) => (
                      <div key={label} className="rounded-lg border border-slate-200 p-2">
                        <p className="text-[9px] font-medium text-slate-500">{label}</p>
                        <div className="mt-1 h-2 w-3/4 rounded bg-slate-100" />
                      </div>
                    ))}
                  </div>
                  <button className="mt-4 w-full rounded-lg bg-emerald-500 py-2 text-[11px] font-semibold text-white">
                    PROCEED
                  </button>
                </PhoneMock>

                <PhoneMock className="mt-10">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-600">Personal Details</p>
                  <p className="mt-2 text-sm font-semibold text-slate-900">1 / 10</p>

                  <div className="mt-4 space-y-2">
                    {["Full Name", "Father's Name", "DOB", "Address"].map((l) => (
                      <div key={l} className="rounded-lg border border-slate-200 p-2">
                        <p className="text-[9px] font-medium text-slate-500">{l}</p>
                        <div className="mt-1 h-2 w-2/3 rounded bg-slate-100" />
                      </div>
                    ))}
                  </div>
                  <button className="mt-4 w-full rounded-lg bg-emerald-500 py-2 text-[11px] font-semibold text-white">
                    DONE
                  </button>
                </PhoneMock>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function PhoneMock({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-[1.5rem] border-[6px] border-slate-900 bg-slate-900 shadow-2xl ${className}`}>
      <div className="absolute left-1/2 top-0 h-4 w-20 -translate-x-1/2 rounded-b-2xl bg-slate-900" />
      <div className="overflow-hidden rounded-[1.15rem] bg-white p-4">
        <div className="mt-2">{children}</div>
      </div>
    </div>
  );
}