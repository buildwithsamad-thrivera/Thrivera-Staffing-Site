"use client";

import { useState } from "react";
import { Icon } from "@/components/icons";
import { Kicker } from "@/components/ui/Kicker";

type FormState = {
  name: string;
  phone: string;
  email: string;
  resume: File | null;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

const INITIAL: FormState = { name: "", phone: "", email: "", resume: null };

export function CareerForm() {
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

    if (!form.phone.trim()) e.phone = "Mobile number is required";
    else if (!/^[+\d][\d\s-]{7,}$/.test(form.phone.trim()))
      e.phone = "Enter a valid mobile number";

    if (!form.email.trim()) e.email = "Email address is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      e.email = "Enter a valid email address";

    if (!form.resume) e.resume = "Please upload your resume";
    else if (form.resume.size > 5 * 1024 * 1024)
      e.resume = "File size must be under 5 MB";
    else if (!/\.(pdf|doc|docx)$/i.test(form.resume.name))
      e.resume = "Only PDF, DOC, or DOCX files are accepted";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    // ⚠️ TODO: replace with a real API call to /api/careers
    // Example:
    //   const fd = new FormData();
    //   fd.append("name", form.name);
    //   fd.append("phone", form.phone);
    //   fd.append("email", form.email);
    //   fd.append("resume", form.resume!);
    //   const res = await fetch("/api/careers", { method: "POST", body: fd });
    //   if (!res.ok) { setSubmitting(false); return; }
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
          Thank you — we&apos;ve received your resume.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-navy-900/65">
          Our talent team will review your application and reach out if there&apos;s
          a fit. In the meantime, feel free to explore{" "}
          <a
            href="/about"
            className="font-semibold text-accent-600 underline-offset-2 hover:underline"
          >
            life at Thrivera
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
        <Kicker label="Let's Get In Touch" />
        <h2 className="mt-3 text-2xl font-black leading-tight tracking-tight text-navy-900 md:text-3xl">
          Join our talent pool.
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-navy-900/65">
          Share your resume — we review every submission and reach out when
          there&apos;s a fit for your skills and experience.
        </p>
      </div>

      {/* Form body */}
      <form onSubmit={onSubmit} noValidate className="space-y-5 px-7 py-7">
        {/* Full Name */}
        <div>
          <label
            htmlFor="career-name"
            className="kicker text-[.55rem] text-navy-900/55"
          >
            Full Name
          </label>
          <input
            id="career-name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="e.g. Priya Sharma"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "career-name-error" : undefined}
            className={`mt-2 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-navy-900/35 focus:outline-none focus:ring-2 focus:ring-accent-500/25 ${
              errors.name
                ? "border-red-300 focus:border-red-400"
                : "border-navy-900/15 focus:border-accent-500"
            }`}
          />
          {errors.name && (
            <p
              id="career-name-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.name}
            </p>
          )}
        </div>

        {/* Mobile Number */}
        <div>
          <label
            htmlFor="career-phone"
            className="kicker text-[.55rem] text-navy-900/55"
          >
            Mobile Number
          </label>
          <input
            id="career-phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="+91 98765 43210"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "career-phone-error" : undefined}
            className={`mt-2 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-navy-900/35 focus:outline-none focus:ring-2 focus:ring-accent-500/25 ${
              errors.phone
                ? "border-red-300 focus:border-red-400"
                : "border-navy-900/15 focus:border-accent-500"
            }`}
          />
          {errors.phone && (
            <p
              id="career-phone-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.phone}
            </p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label
            htmlFor="career-email"
            className="kicker text-[.55rem] text-navy-900/55"
          >
            Email Address
          </label>
          <input
            id="career-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "career-email-error" : undefined}
            className={`mt-2 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-navy-900/35 focus:outline-none focus:ring-2 focus:ring-accent-500/25 ${
              errors.email
                ? "border-red-300 focus:border-red-400"
                : "border-navy-900/15 focus:border-accent-500"
            }`}
          />
          {errors.email && (
            <p
              id="career-email-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.email}
            </p>
          )}
        </div>

        {/* Upload Resume */}
        <div>
          <label
            htmlFor="career-resume"
            className="kicker text-[.55rem] text-navy-900/55"
          >
            Upload Resume
          </label>

          <label
            htmlFor="career-resume"
            className={`mt-2 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed px-4 py-6 text-center transition-colors ${
              errors.resume
                ? "border-red-300 bg-red-50/40"
                : form.resume
                ? "border-accent-500/50 bg-accent-500/5"
                : "border-navy-900/15 bg-cream-50 hover:border-accent-500/50 hover:bg-accent-500/5"
            }`}
          >
            <input
              id="career-resume"
              type="file"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={(e) => update("resume", e.target.files?.[0] ?? null)}
              className="sr-only"
            />

            {form.resume ? (
              <>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-accent-500 text-white">
                  <Icon.FileCheck className="h-5 w-5" />
                </span>
                <p className="text-sm font-semibold text-navy-900">
                  {form.resume.name}
                </p>
                <p className="text-xs text-navy-900/55">
                  {(form.resume.size / 1024).toFixed(0)} KB · click to change
                </p>
              </>
            ) : (
              <>
                <Icon.Upload className="h-6 w-6 text-navy-900/40" />
                <p className="text-sm font-semibold text-navy-900">
                  Click to upload
                </p>
                <p className="text-xs text-navy-900/55">
                  PDF, DOC, or DOCX · up to 5 MB
                </p>
              </>
            )}
          </label>

          {errors.resume && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.resume}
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
              Submitting…
            </>
          ) : (
            <>
              Submit Application
              <Icon.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>

        <p className="text-[11px] leading-relaxed text-navy-900/50">
          By submitting, you agree to be contacted by Thrivera regarding potential
          opportunities. Your details are kept confidential.
        </p>
      </form>
    </div>
  );
}