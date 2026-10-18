"use client";

import { useState } from "react";
import { Icon } from "@/components/icons";
import { Kicker } from "@/components/ui/Kicker";

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

const INITIAL: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

const SERVICES = [
  "Workforce Staffing Solutions",
  "Permanent Hiring Solutions",
  "Payroll & Statutory Compliance",
  "RPO & Workforce Outsourcing",
  "Digital HR Solutions",
  "Workforce Outsourcing",
  "Compliance Advisory & Labour Law Support",
  "Multiple services / Not sure",
];

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const e: FieldErrors = {};

    if (!form.name.trim()) e.name = "Please enter your full name";
    if (!form.company.trim()) e.company = "Please enter your company name";

    if (!form.email.trim()) e.email = "Email address is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      e.email = "Enter a valid email address";

    if (!form.phone.trim()) e.phone = "Mobile number is required";
    else if (!/^[+\d][\d\s-]{7,}$/.test(form.phone.trim()))
      e.phone = "Enter a valid mobile number";

    if (!form.service) e.service = "Please select a service";
    if (!form.message.trim()) e.message = "Please tell us about your requirement";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    // ⚠️ TODO: replace with a real API call to /api/contact
    // Example:
    //   const res = await fetch("/api/contact", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify(form),
    //   });
    //   if (!res.ok) { setSubmitting(false); setErrors({ message: "Something went wrong. Please try again." }); return; }
    await new Promise((r) => setTimeout(r, 1200));

    setSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-lg border border-navy-900/10 bg-white p-10 text-center shadow-sm"
      >
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-accent-500/10">
          <Icon.CheckCircle className="h-8 w-8 text-accent-600" />
        </span>
        <h2 className="mt-6 text-2xl font-black tracking-tight text-navy-900">
          Thank you — we&apos;ve received your message.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-navy-900/65">
          A senior member of our team will respond within 48 hours. For urgent
          enquiries, call us at{" "}
          <a
            href="tel:+910000000000"
            className="font-semibold text-accent-600 underline-offset-2 hover:underline"
          >
            +91 00000 00000
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-navy-900/10 bg-white shadow-sm">
      {/* Header strip */}
      <div className="relative border-b border-navy-900/10 bg-cream-50 px-7 pt-7 pb-6">
        <div className="absolute inset-x-0 top-0 h-1 bg-accent-500" />
        <Kicker label="Send us a message" />
        <h2 className="mt-3 text-2xl font-black leading-tight tracking-tight text-navy-900 md:text-3xl">
          Tell us about your requirement.
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-navy-900/65">
          A few details help us route your enquiry to the right specialist and
          respond with a tailored proposal.
        </p>
      </div>

      {/* Form body */}
      <form onSubmit={onSubmit} noValidate className="space-y-5 px-7 py-7">
        {/* Row: Name + Company */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="kicker text-[.55rem] text-navy-900/55">
              Full Name
            </label>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="e.g. Priya Sharma"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              className={`mt-2 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-navy-900/35 focus:outline-none focus:ring-2 focus:ring-accent-500/25 ${
                errors.name ? "border-red-300 focus:border-red-400" : "border-navy-900/15 focus:border-accent-500"
              }`}
            />
            {errors.name && (
              <p id="contact-name-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-company" className="kicker text-[.55rem] text-navy-900/55">
              Company Name
            </label>
            <input
              id="contact-company"
              type="text"
              autoComplete="organization"
              value={form.company}
              onChange={(e) => update("company", e.target.value)}
              placeholder="e.g. Acme Industries"
              aria-invalid={!!errors.company}
              aria-describedby={errors.company ? "contact-company-error" : undefined}
              className={`mt-2 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-navy-900/35 focus:outline-none focus:ring-2 focus:ring-accent-500/25 ${
                errors.company ? "border-red-300 focus:border-red-400" : "border-navy-900/15 focus:border-accent-500"
              }`}
            />
            {errors.company && (
              <p id="contact-company-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.company}
              </p>
            )}
          </div>
        </div>

        {/* Row: Email + Phone */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-email" className="kicker text-[.55rem] text-navy-900/55">
              Work Email
            </label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              inputMode="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="you@company.com"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              className={`mt-2 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-navy-900/35 focus:outline-none focus:ring-2 focus:ring-accent-500/25 ${
                errors.email ? "border-red-300 focus:border-red-400" : "border-navy-900/15 focus:border-accent-500"
              }`}
            />
            {errors.email && (
              <p id="contact-email-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-phone" className="kicker text-[.55rem] text-navy-900/55">
              Mobile Number
            </label>
            <input
              id="contact-phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="+91 98765 43210"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "contact-phone-error" : undefined}
              className={`mt-2 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-navy-900/35 focus:outline-none focus:ring-2 focus:ring-accent-500/25 ${
                errors.phone ? "border-red-300 focus:border-red-400" : "border-navy-900/15 focus:border-accent-500"
              }`}
            />
            {errors.phone && (
              <p id="contact-phone-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        {/* Service interest */}
        <div>
          <label htmlFor="contact-service" className="kicker text-[.55rem] text-navy-900/55">
            Service Interested In
          </label>
          <select
            id="contact-service"
            value={form.service}
            onChange={(e) => update("service", e.target.value)}
            aria-invalid={!!errors.service}
            aria-describedby={errors.service ? "contact-service-error" : undefined}
            className={`mt-2 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500/25 ${
              form.service ? "text-navy-900" : "text-navy-900/45"
            } ${errors.service ? "border-red-300 focus:border-red-400" : "border-navy-900/15 focus:border-accent-500"}`}
          >
            <option value="">Select a service…</option>
            {SERVICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id="contact-service-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.service}
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label htmlFor="contact-message" className="kicker text-[.55rem] text-navy-900/55">
            How can we help?
          </label>
          <textarea
            id="contact-message"
            rows={5}
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder="Tell us about your hiring volume, locations, current setup, or specific compliance need…"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={`mt-2 w-full resize-y rounded-md border bg-white px-3.5 py-2.5 text-sm leading-relaxed text-navy-900 placeholder:text-navy-900/35 focus:outline-none focus:ring-2 focus:ring-accent-500/25 ${
              errors.message ? "border-red-300 focus:border-red-400" : "border-navy-900/15 focus:border-accent-500"
            }`}
          />
          {errors.message && (
            <p id="contact-message-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.message}
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          className="group mt-2 inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent-500 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-accent-600 disabled:cursor-wait disabled:opacity-80"
        >
          {submitting ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Sending…
            </>
          ) : (
            <>
              Send Message
              <Icon.Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>

        <p className="text-[11px] leading-relaxed text-navy-900/50">
          By submitting, you agree to be contacted by Thrivera regarding your
          enquiry. Your details are kept confidential and never shared.
        </p>
      </form>
    </div>
  );
}