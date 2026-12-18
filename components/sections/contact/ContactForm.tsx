"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Kicker } from "@/components/ui/Kicker";
import { getTrackingMetadata } from "@/lib/utm";

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  city: string;
  headcount: string;
  message: string;
  consent: boolean;
  website_hp: string;
};

type FieldErrorKey =
  | "name"
  | "company"
  | "email"
  | "phone"
  | "service"
  | "city"
  | "headcount"
  | "message"
  | "consent";

type FieldErrors = Partial<Record<FieldErrorKey, string>>;

const INITIAL: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  city: "",
  headcount: "",
  message: "",
  consent: false,
  website_hp: "",
};

const SERVICES = [
  "Workforce Staffing Solutions",
  "Permanent Hiring Solutions",
  "Payroll & Statutory Support",
  "RPO & Workforce Outsourcing",
  "Digital HR Solutions",
  "Workforce Outsourcing",
  "Statutory Advisory & Labour Law Support",
  "Multiple services / Not sure",
];

const HEADCOUNT_OPTIONS = [
  "1–25 Employees",
  "26–100 Employees",
  "101–500 Employees",
  "500+ Employees",
];

function mapBackendField(field: string): FieldErrorKey | null {
  switch (field) {
    case "full_name":
    case "name":
      return "name";
    case "company":
      return "company";
    case "email":
      return "email";
    case "phone":
      return "phone";
    case "service":
      return "service";
    case "city":
      return "city";
    case "headcount":
      return "headcount";
    case "message":
      return "message";
    case "consent":
      return "consent";
    default:
      return null;
  }
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [inquiryId, setInquiryId] = useState<string | null>(null);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (key !== "website_hp") {
      setErrors((e) => ({ ...e, [key]: undefined }));
    }
    setFormError(null);
  };

  const validate = (): boolean => {
    const e: FieldErrors = {};

    if (!form.name.trim()) e.name = "Please enter your full name";
    if (!form.company.trim()) e.company = "Please enter your company name";

    if (!form.email.trim()) e.email = "Email address is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      e.email = "Enter a valid email address";

    if (!form.phone.trim()) e.phone = "Mobile number is required";
    else if (!/^[+\d][\d\s()-]{7,}$/.test(form.phone.trim()))
      e.phone = "Enter a valid mobile number";

    if (!form.service) e.service = "Please select a service";
    if (!form.message.trim()) e.message = "Please tell us about your requirement";
    if (!form.consent)
      e.consent = "Please agree to allow us to contact you regarding this inquiry";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const resetForm = () => {
    setForm(INITIAL);
    setErrors({});
    setFormError(null);
    setInquiryId(null);
    setSubmitted(false);
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setFormError(null);
    if (!validate()) return;

    setSubmitting(true);

    try {
      const tracking = getTrackingMetadata();
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: form.name.trim(),
          company: form.company.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          service: form.service,
          headcount: form.headcount,
          city: form.city.trim(),
          message: form.message.trim(),
          consent: form.consent,
          website_hp: form.website_hp,
          ...tracking,
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data || data.ok === false) {
        const nextErrors: FieldErrors = {};
        if (data?.details && typeof data.details === "object") {
          for (const [key, msg] of Object.entries(data.details)) {
            const mapped = mapBackendField(key);
            if (mapped && typeof msg === "string") {
              nextErrors[mapped] = msg;
            }
          }
        }

        if (Object.keys(nextErrors).length > 0) {
          setErrors(nextErrors);
        }

        if (res.status === 429) {
          setFormError(
            data?.message ||
              "Too many requests received. Please wait a few minutes before submitting again."
          );
        } else if (res.status === 409) {
          setFormError(
            data?.message ||
              "A similar inquiry was already submitted recently. Our team will reach out shortly."
          );
        } else if (res.status >= 500) {
          setFormError(
            data?.message ||
              "We could not submit your inquiry right now. Please try again shortly or reach us by phone/email."
          );
        } else if (Object.keys(nextErrors).length === 0) {
          setFormError(
            data?.message || "Please review your details and try again."
          );
        }
        return;
      }

      setInquiryId(typeof data.inquiry_id === "string" ? data.inquiry_id : null);
      setForm(INITIAL);
      setErrors({});
      setSubmitted(true);
    } catch {
      setFormError(
        "Unable to reach the server right now. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[24px] border border-border-default bg-white p-10 text-center card-shadow-sm"
      >
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-accent-50">
          <Icon.CheckCircle className="h-8 w-8 text-accent-600" />
        </span>
        <h2 className="mt-6 text-2xl font-bold tracking-tight text-ink">
          Thank you — we&apos;ve received your message.
        </h2>

        {inquiryId && (
          <div className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full border border-border-default bg-surface-subtle px-4 py-1.5 text-xs font-semibold text-navy-900">
            <span className="text-ink-muted">Reference ID:</span>
            <span className="tabular font-bold">{inquiryId}</span>
          </div>
        )}

        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink-muted">
          A senior member of our team will respond within 48 hours. For urgent
          enquiries, call us at{" "}
          <a
            href="tel:+9101245180939"
            className="font-semibold text-teal-700 underline-offset-2 hover:underline"
          >
            +91 0124 5180939
          </a>
          .
        </p>

        <button
          type="button"
          onClick={resetForm}
          className="mt-7 inline-flex items-center gap-2 rounded-[2px] border border-border-default bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-navy-900 hover:bg-surface-subtle"
        >
          <Icon.RotateCcw className="h-4 w-4 text-ink-muted" />
          Submit another inquiry
        </button>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[24px] border border-border-default bg-white card-shadow-sm">
      <div className="relative border-b border-border-default bg-surface-warm px-7 pb-6 pt-7">
        <div className="absolute inset-x-0 top-0 h-1 bg-accent-500" />
        <Kicker label="Send us a message" />
        <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-ink md:text-3xl">
          Tell us about your requirement.
        </h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
          A few details help us route your enquiry to the right specialist and
          respond with a tailored proposal.
        </p>
      </div>

      <form onSubmit={onSubmit} noValidate className="relative space-y-5 px-7 py-7">
        {/* Honeypot field — visually hidden from real visitors */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
        >
          <label htmlFor="contact-website-hp">Website</label>
          <input
            id="contact-website-hp"
            name="website_hp"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website_hp}
            onChange={(e) => update("website_hp", e.target.value)}
          />
        </div>

        {formError && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-[10px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            <Icon.AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            <span>{formError}</span>
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="kicker text-[11px] text-ink-muted">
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
              className={`mt-2 w-full rounded-[5px] border bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-teal-700/20 ${
                errors.name ? "border-red-400 focus:border-red-500" : "border-border-default focus:border-teal-700"
              }`}
            />
            {errors.name && (
              <p id="contact-name-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-company" className="kicker text-[11px] text-ink-muted">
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
              className={`mt-2 w-full rounded-[5px] border bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-teal-700/20 ${
                errors.company ? "border-red-400 focus:border-red-500" : "border-border-default focus:border-teal-700"
              }`}
            />
            {errors.company && (
              <p id="contact-company-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                {errors.company}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-email" className="kicker text-[11px] text-ink-muted">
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
              className={`mt-2 w-full rounded-[5px] border bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-teal-700/20 ${
                errors.email ? "border-red-400 focus:border-red-500" : "border-border-default focus:border-teal-700"
              }`}
            />
            {errors.email && (
              <p id="contact-email-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-phone" className="kicker text-[11px] text-ink-muted">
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
              className={`mt-2 w-full rounded-[5px] border bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-teal-700/20 ${
                errors.phone ? "border-red-400 focus:border-red-500" : "border-border-default focus:border-teal-700"
              }`}
            />
            {errors.phone && (
              <p id="contact-phone-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="contact-service" className="kicker text-[11px] text-ink-muted">
            Service Interested In
          </label>
          <select
            id="contact-service"
            value={form.service}
            onChange={(e) => update("service", e.target.value)}
            aria-invalid={!!errors.service}
            aria-describedby={errors.service ? "contact-service-error" : undefined}
            className={`mt-2 w-full rounded-[5px] border bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-700/20 ${
              form.service ? "text-ink" : "text-ink-subtle"
            } ${errors.service ? "border-red-400 focus:border-red-500" : "border-border-default focus:border-teal-700"}`}
          >
            <option value="">Select a service…</option>
            {SERVICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id="contact-service-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.service}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-city" className="kicker text-[11px] text-ink-muted">
              City / Location
            </label>
            <input
              id="contact-city"
              name="city"
              type="text"
              maxLength={100}
              value={form.city}
              onChange={(e) => update("city", e.target.value)}
              placeholder="e.g., Gurugram, Delhi NCR, Ahmedabad"
              aria-invalid={!!errors.city}
              aria-describedby={errors.city ? "contact-city-error" : undefined}
              className={`mt-2 w-full rounded-[5px] border bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-teal-700/20 ${
                errors.city ? "border-red-400 focus:border-red-500" : "border-border-default focus:border-teal-700"
              }`}
            />
            {errors.city && (
              <p id="contact-city-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                {errors.city}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-headcount" className="kicker text-[11px] text-ink-muted">
              Estimated Headcount
            </label>
            <select
              id="contact-headcount"
              name="headcount"
              value={form.headcount}
              onChange={(e) => update("headcount", e.target.value)}
              aria-invalid={!!errors.headcount}
              aria-describedby={errors.headcount ? "contact-headcount-error" : undefined}
              className={`mt-2 w-full rounded-[5px] border bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-700/20 ${
                form.headcount ? "text-ink" : "text-ink-subtle"
              } ${errors.headcount ? "border-red-400 focus:border-red-500" : "border-border-default focus:border-teal-700"}`}
            >
              <option value="">Select headcount (optional)</option>
              {HEADCOUNT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.headcount && (
              <p id="contact-headcount-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                {errors.headcount}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className="kicker text-[11px] text-ink-muted">
            How can we help?
          </label>
          <textarea
            id="contact-message"
            rows={5}
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder="Tell us about your hiring volume, locations, current setup, or specific workforce support need…"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={`mt-2 w-full resize-y rounded-[5px] border bg-white px-4 py-3 text-sm leading-relaxed text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-teal-700/20 ${
              errors.message ? "border-red-400 focus:border-red-500" : "border-border-default focus:border-teal-700"
            }`}
          />
          {errors.message && (
            <p id="contact-message-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-consent"
            className={`flex cursor-pointer items-start gap-3 rounded-[10px] border px-4 py-3 text-xs leading-relaxed transition-colors ${
              errors.consent
                ? "border-red-300 bg-red-50/50 text-ink"
                : "border-border-default bg-surface-subtle/60 text-ink-muted hover:border-navy-900/30"
            }`}
          >
            <input
              id="contact-consent"
              name="consent"
              type="checkbox"
              checked={form.consent}
              onChange={(e) => update("consent", e.target.checked)}
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? "contact-consent-error" : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 rounded-[2px] border-border-default text-accent-500 accent-accent-500 focus:ring-2 focus:ring-accent-500/30"
            />
            <span>
              I agree to allow Thrivera Staffing Services to contact me regarding
              this inquiry, in accordance with our{" "}
              <Link
                href="/privacy"
                className="font-semibold text-teal-700 underline underline-offset-2 hover:text-navy-900"
              >
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link
                href="/terms"
                className="font-semibold text-teal-700 underline underline-offset-2 hover:text-navy-900"
              >
                Terms of Use
              </Link>
              .
            </span>
          </label>
          {errors.consent && (
            <p id="contact-consent-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.consent}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="group mt-2 inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-accent-500 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-accent-600 disabled:cursor-wait disabled:opacity-80"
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

        <p className="text-xs leading-relaxed text-ink-muted">
          Your details are kept strictly confidential and processed solely to
          respond to your enquiry.
        </p>
      </form>
    </div>
  );
}
