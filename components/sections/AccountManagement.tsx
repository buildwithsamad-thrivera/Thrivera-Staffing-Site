import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/icons";
import { BACKEND_TEAM, FRONTEND_REGIONS, CLIENT_STRUCTURE } from "@/lib/data";

export function AccountManagement() {
  return (
    <section className="relative bg-slate-50 py-24">
      <Container>
        <SectionHeading
          eyebrow="Account Management"
          title="A team structure built for accountability."
          description="Dedicated backend specialists and front-end account managers — coordinated for seamless delivery."
        />

        {/* Backend */}
        <Reveal>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-slate-900 text-white">
                <Icon.Users className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-slate-900">Thrivera Backend Team</h3>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {BACKEND_TEAM.map((b) => {
                const I = b.icon;
                return (
                  <div key={b.title} className="group rounded-2xl border border-slate-100 bg-slate-50/60 p-5 transition-colors hover:border-blue-200 hover:bg-blue-50/50">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-white text-blue-600 shadow-soft">
                      <I className="h-5 w-5" />
                    </div>
                    <p className="mt-4 text-sm font-semibold text-slate-900">{b.title}</p>
                    <p className="mt-1 text-xs text-slate-600">{b.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Front end */}
        <Reveal delay={100}>
          <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 text-white">
                <Icon.Globe className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-slate-900">Thrivera Front End Team</h3>
            </div>

            <div className="mt-6 flex justify-center">
              <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-lift">
                <span className="flex items-center gap-2">
                  <Icon.UserCheck className="h-4 w-4" /> Account Manager
                </span>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FRONTEND_REGIONS.map((r) => (
                <div key={r} className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5 text-center">
                  <p className="text-sm font-semibold text-slate-900">{r} Region</p>
                  <p className="mt-1 text-xs text-slate-600">Recruiter & OPS</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Client structure */}
        <Reveal delay={200}>
          <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-600 text-white">
                <Icon.Building className="h-5 w-5" />
              </span>
              <h3 className="text-lg font-semibold text-slate-900">Client Structure</h3>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {CLIENT_STRUCTURE.map((c, i) => (
                <div key={c} className="flex items-center gap-3">
                  <span className="rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white">{c}</span>
                  {i < CLIENT_STRUCTURE.length - 1 && <Icon.ArrowRight className="h-4 w-4 text-slate-300" />}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}