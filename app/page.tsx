import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Stats } from "@/components/sections/Stats";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { WhyDifferent } from "@/components/sections/WhyDifferent";
import { Process } from "@/components/sections/Process";
import { Payroll } from "@/components/sections/Payroll";
import { Compliance } from "@/components/sections/Compliance";
import { StaffingValue } from "@/components/sections/StaffingValue";
import { Industries } from "@/components/sections/Industries";
import { Onboarding } from "@/components/sections/Onboarding";
import { Dashboard } from "@/components/sections/Dashboard";
import { AccountManagement } from "@/components/sections/AccountManagement";
import { Governance } from "@/components/sections/Governance";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <TrustBar />
      <Stats />
      <About />
      <Services />
      <WhyDifferent />
      <Process />
      <Payroll />
      <Compliance />
      <StaffingValue />
      <Industries />
      <Onboarding />
      <Dashboard />
      <AccountManagement />
      <Governance />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}