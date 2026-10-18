import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/icons";

const SIDEBAR = ["Salary / Leave", "Computation Sheet", "Reimbursement", "Form-16", "Declaration", "My Documents", "Mark Attendance", "Leave Request"];

const APP_FEATURES = [
  "My Information", "Upload Documents", "Access ESI / TIC", "Salary-slip",
  "Reimbursement Slip", "Form 16", "Daily Attendance", "Leave Statement",
  "News Letter", "Employee Registration",
];

export function Dashboard() {
  return (
    <section className="relative bg-white py-24">
      <Container>
        <SectionHeading
          eyebrow="Employee Self Service"
          title="Empowering employees. Simplifying processes."
          description="Access salary slips, leave requests, reimbursements, Form-16 and more — all in one place."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Dashboard */}
          <Reveal className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/60 px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 text-xs font-bold text-white">T</div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Welcome, Abhishek</p>
                    <p className="text-[11px] text-slate-500">Employee · BSRD100423</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">Active</span>
              </div>
              <div className="grid gap-0 sm:grid-cols-[200px_1fr]">
                <aside className="hidden border-r border-slate-100 bg-slate-50/40 p-4 sm:block">
                  {SIDEBAR.map((s, i) => (
                    <div key={s} className={`mb-1 flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium ${i === 0 ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-white"}`}>
                      <Icon.FileText className="h-3.5 w-3.5" />
                      {s}
                    </div>
                  ))}
                </aside>
                <div className="p-6">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Leave Requests", value: "0",    tone: "bg-blue-50 text-blue-700" },
                      { label: "Approvals",      value: "0",    tone: "bg-emerald-50 text-emerald-700" },
                      { label: "Documents",      value: "5",    tone: "bg-amber-50 text-amber-700" },
                    ].map((k) => (
                      <div key={k.label} className={`rounded-2xl p-4 ${k.tone}`}>
                        <p className="text-2xl font-bold">{k.value}</p>
                        <p className="mt-1 text-[10px] font-medium uppercase tracking-wider opacity-80">{k.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 rounded-2xl border border-slate-100 p-4">
                    <div className="flex items-center gap-2">
                      <Icon.Shield className="h-4 w-4 text-blue-600" />
                      <p className="text-xs font-semibold text-slate-900">News & Announcements</p>
                    </div>
                    <ul className="mt-3 space-y-2">
                      {[
                        "New HR Policy Update — Effective 1st Oct 2024",
                        "Monthly Townhall Meeting on 5th Oct 2024",
                        "Diwali Holiday List Announced",
                        "Digital Payslip Now Available",
                      ].map((a) => (
                        <li key={a} className="flex items-start gap-2 text-[11px] text-slate-600">
                          <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-blue-500" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Mobile app features */}
          <Reveal className="lg:col-span-5" delay={100}>
            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-7 shadow-soft">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-slate-900 text-white">
                  <Icon.Smartphone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Mobile App</p>
                  <p className="text-[11px] text-slate-500">Everything in your pocket</p>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-2">
                {APP_FEATURES.map((f) => (
                  <div key={f} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-2.5">
                    <Icon.CheckCircle className="h-3.5 w-3.5 flex-shrink-0 text-blue-500" />
                    <span className="text-[11px] font-medium text-slate-700">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}