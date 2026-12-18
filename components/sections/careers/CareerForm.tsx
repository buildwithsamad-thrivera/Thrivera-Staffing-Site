"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Kicker } from "@/components/ui/Kicker";
import { getTrackingMetadata } from "@/lib/utm";
import type { SelectedJobOpening } from "./jobUtils";

interface CareerFormProps {
  selectedJob?: SelectedJobOpening | null;
  onClearSelectedJob?: () => void;
}

type FormState = {
  name: string;
  phone: string;
  email: string;
  location: string;
  experience: string;
  preferred_role: string;
  linkedin_url: string;
  cover_letter: string;
  resume: File | null;
  consent: boolean;
  website_hp: string;
};

type FieldErrorKey =
  | "name"
  | "phone"
  | "email"
  | "location"
  | "experience"
  | "preferred_role"
  | "linkedin_url"
  | "cover_letter"
  | "resume"
  | "consent";

type FieldErrors = Partial<Record<FieldErrorKey, string>>;

const MAX_RESUME_BYTES = 4 * 1024 * 1024; // 4 MB

const INITIAL: FormState = {
  name: "",
  phone: "",
  email: "",
  location: "",
  experience: "",
  preferred_role: "",
  linkedin_url: "",
  cover_letter: "",
  resume: null,
  consent: false,
  website_hp: "",
};

function mapBackendField(field: string): FieldErrorKey | null {
  switch (field) {
    case "full_name":
    case "name":
      return "name";
    case "phone":
      return "phone";
    case "email":
      return "email";
    case "location":
      return "location";
    case "experience":
      return "experience";
    case "preferred_role":
      return "preferred_role";
    case "linkedin_url":
      return "linkedin_url";
    case "cover_letter":
      return "cover_letter";
    case "resume":
      return "resume";
    case "consent":
      return "consent";
    default:
      return null;
  }
}

export function CareerForm({
  selectedJob = null,
  onClearSelectedJob,
}: CareerFormProps) {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<{
    message: string;
    code?: string;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [applicationId, setApplicationId] = useState<string | null>(null);
  const [submittedRoleLabel, setSubmittedRoleLabel] = useState<string | null>(
    null
  );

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

    if (!form.phone.trim()) e.phone = "Mobile number is required";
    else if (!/^[+\d][\d\s()-]{7,}$/.test(form.phone.trim()))
      e.phone = "Enter a valid mobile number";

    if (!form.email.trim()) e.email = "Email address is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      e.email = "Enter a valid email address";

    if (!form.resume) e.resume = "Please upload your resume";
    else if (!/\.(pdf|doc|docx)$/i.test(form.resume.name))
      e.resume = "Only PDF, DOC, or DOCX files are accepted";
    else if (form.resume.size > MAX_RESUME_BYTES)
      e.resume = "File size must be under 4 MB";

    if (!form.consent)
      e.consent =
        "Please confirm consent so our talent team can review your application";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const resetForm = () => {
    setForm(INITIAL);
    setErrors({});
    setFormError(null);
    setApplicationId(null);
    setSubmittedRoleLabel(null);
    setSubmitted(false);
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setFormError(null);
    if (!validate() || !form.resume) return;

    setSubmitting(true);

    try {
      const tracking = getTrackingMetadata();
      const body = new FormData();
      body.append("full_name", form.name.trim());
      body.append("phone", form.phone.trim());
      body.append("email", form.email.trim());
      if (selectedJob?.id) {
        body.append("job_opening", selectedJob.id);
      }
      if (form.location.trim()) body.append("location", form.location.trim());
      if (form.experience.trim())
        body.append("experience", form.experience.trim());
      if (form.preferred_role.trim()) {
        body.append("preferred_role", form.preferred_role.trim());
      }
      if (form.linkedin_url.trim())
        body.append("linkedin_url", form.linkedin_url.trim());
      if (form.cover_letter.trim())
        body.append("cover_letter", form.cover_letter.trim());
      body.append("consent", form.consent ? "true" : "false");
      body.append("website_hp", form.website_hp);
      body.append("source_page", tracking.source_page);
      body.append("utm_source", tracking.utm_source);
      body.append("utm_medium", tracking.utm_medium);
      body.append("utm_campaign", tracking.utm_campaign);
      body.append("resume", form.resume, form.resume.name);

      const res = await fetch("/api/careers", {
        method: "POST",
        body,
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

        const code = typeof data?.code === "string" ? data.code : undefined;

        if (res.status === 409 || code === "DUPLICATE_APPLICATION") {
          setFormError({
            code: "DUPLICATE_APPLICATION",
            message:
              data?.message ||
              "We already have an application on file with this email address for this role.",
          });
        } else if (res.status === 410 || code === "OPENING_CLOSED") {
          setFormError({
            code: "OPENING_CLOSED",
            message:
              data?.message ||
              "This job opening has recently closed. You can switch to a general application to submit your profile to our talent pool.",
          });
        } else if (res.status === 429 || code === "RATE_LIMITED") {
          setFormError({
            code: "RATE_LIMITED",
            message:
              data?.message ||
              "Too many submissions received. Please wait a few minutes and try again.",
          });
        } else if (res.status >= 500) {
          setFormError({
            code,
            message:
              data?.message ||
              "We could not submit your application right now. Please try again shortly or email your resume to info@thrivera.in.",
          });
        } else if (Object.keys(nextErrors).length === 0) {
          setFormError({
            code,
            message:
              data?.message || "Please review the form details and try again.",
          });
        }
        return;
      }

      setApplicationId(
        typeof data.application_id === "string" ? data.application_id : null
      );
      setSubmittedRoleLabel(
        selectedJob ? `${selectedJob.title} (${selectedJob.id})` : null
      );
      setSubmitted(true);
    } catch {
      setFormError({
        message:
          "Unable to reach the server right now. Please check your connection and try again.",
      });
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
          Thank you — we&apos;ve received your application.
        </h2>

        {applicationId && (
          <div className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full border border-border-default bg-surface-subtle px-4 py-1.5 text-xs font-semibold text-navy-900">
            <span className="text-ink-muted">Application ID:</span>
            <span className="tabular font-bold">{applicationId}</span>
          </div>
        )}

        {submittedRoleLabel && (
          <p className="mt-3 text-xs font-medium text-ink-muted">
            Role: <span className="font-semibold text-ink">{submittedRoleLabel}</span>
          </p>
        )}

        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink-muted">
          Our talent team will review your application and reach out if there&apos;s
          a fit. In the meantime, feel free to explore{" "}
          <Link
            href="/about"
            className="font-semibold text-teal-700 underline-offset-2 hover:underline"
          >
            life at Thrivera
          </Link>
          .
        </p>

        <button
          type="button"
          onClick={resetForm}
          className="mt-7 inline-flex items-center gap-2 rounded-[2px] border border-border-default bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-navy-900 hover:bg-surface-subtle"
        >
          <Icon.RotateCcw className="h-4 w-4 text-ink-muted" />
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[24px] border border-border-default bg-white card-shadow-sm">
      {/* Header strip */}
      <div className="relative border-b border-border-default bg-surface-warm px-7 pb-6 pt-7">
        <div className="absolute inset-x-0 top-0 h-1 bg-accent-500" />
        <Kicker label="Let's Get In Touch" />
        <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-ink md:text-3xl">
          {selectedJob ? "Apply for this role." : "Join our talent pool."}
        </h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
          Share your resume — we review every submission and reach out when
          there&apos;s a fit for your skills and experience.
        </p>
      </div>

      {/* Selected Role Banner */}
      {selectedJob && (
        <div className="flex flex-col justify-between gap-3 border-b border-accent-500/20 bg-accent-50 px-7 py-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-navy-900">
              Applying for:{" "}
              <span className="font-bold text-ink">
                {selectedJob.title} ({selectedJob.id})
              </span>
            </p>
            {(selectedJob.department || selectedJob.location) && (
              <p className="mt-0.5 text-xs text-ink-muted">
                {[selectedJob.department, selectedJob.location]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            )}
          </div>
          {onClearSelectedJob && (
            <button
              type="button"
              onClick={() => {
                onClearSelectedJob();
                setFormError(null);
              }}
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-[2px] border border-border-default bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-navy-900 hover:bg-surface-subtle sm:self-auto"
            >
              <Icon.X className="h-3.5 w-3.5" />
              Switch to General Application
            </button>
          )}
        </div>
      )}

      {/* Form body */}
      <form onSubmit={onSubmit} noValidate className="relative space-y-5 px-7 py-7">
        {/* Honeypot field — visually hidden */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
        >
          <label htmlFor="career-website-hp">Website</label>
          <input
            id="career-website-hp"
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
            className="flex flex-col gap-3 rounded-[10px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-2.5">
              <Icon.AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              <span>{formError.message}</span>
            </div>
            {formError.code === "OPENING_CLOSED" &&
              selectedJob &&
              onClearSelectedJob && (
                <button
                  type="button"
                  onClick={() => {
                    onClearSelectedJob();
                    setFormError(null);
                  }}
                  className="shrink-0 self-start rounded-[2px] border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-800 transition-colors hover:bg-red-100 sm:self-auto"
                >
                  Switch to General Application
                </button>
              )}
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="career-name"
              className="kicker text-[11px] text-ink-muted"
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
              className={`mt-2 w-full rounded-[5px] border bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-teal-700/20 ${
                errors.name
                  ? "border-red-400 focus:border-red-500"
                  : "border-border-default focus:border-teal-700"
              }`}
            />
            {errors.name && (
              <p
                id="career-name-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="career-phone"
              className="kicker text-[11px] text-ink-muted"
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
              className={`mt-2 w-full rounded-[5px] border bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-teal-700/20 ${
                errors.phone
                  ? "border-red-400 focus:border-red-500"
                  : "border-border-default focus:border-teal-700"
              }`}
            />
            {errors.phone && (
              <p
                id="career-phone-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="career-email"
              className="kicker text-[11px] text-ink-muted"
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
              className={`mt-2 w-full rounded-[5px] border bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-teal-700/20 ${
                errors.email
                  ? "border-red-400 focus:border-red-500"
                  : "border-border-default focus:border-teal-700"
              }`}
            />
            {errors.email && (
              <p
                id="career-email-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="career-location"
              className="kicker text-[11px] text-ink-muted"
            >
              Current City <span className="font-normal">(Optional)</span>
            </label>
            <input
              id="career-location"
              type="text"
              autoComplete="address-level2"
              value={form.location}
              onChange={(e) => update("location", e.target.value)}
              placeholder="e.g. Gurugram, Delhi NCR, Bengaluru"
              aria-invalid={!!errors.location}
              aria-describedby={
                errors.location ? "career-location-error" : undefined
              }
              className={`mt-2 w-full rounded-[5px] border bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-teal-700/20 ${
                errors.location
                  ? "border-red-400 focus:border-red-500"
                  : "border-border-default focus:border-teal-700"
              }`}
            />
            {errors.location && (
              <p
                id="career-location-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.location}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="career-experience"
              className="kicker text-[11px] text-ink-muted"
            >
              Experience <span className="font-normal">(Optional)</span>
            </label>
            <input
              id="career-experience"
              type="text"
              value={form.experience}
              onChange={(e) => update("experience", e.target.value)}
              placeholder="e.g. 3+ years in Recruitment"
              aria-invalid={!!errors.experience}
              aria-describedby={
                errors.experience ? "career-experience-error" : undefined
              }
              className={`mt-2 w-full rounded-[5px] border bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-teal-700/20 ${
                errors.experience
                  ? "border-red-400 focus:border-red-500"
                  : "border-border-default focus:border-teal-700"
              }`}
            />
            {errors.experience && (
              <p
                id="career-experience-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.experience}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="career-linkedin"
              className="kicker text-[11px] text-ink-muted"
            >
              LinkedIn URL <span className="font-normal">(Optional)</span>
            </label>
            <input
              id="career-linkedin"
              type="url"
              value={form.linkedin_url}
              onChange={(e) => update("linkedin_url", e.target.value)}
              placeholder="https://linkedin.com/in/..."
              aria-invalid={!!errors.linkedin_url}
              aria-describedby={
                errors.linkedin_url ? "career-linkedin-error" : undefined
              }
              className={`mt-2 w-full rounded-[5px] border bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-teal-700/20 ${
                errors.linkedin_url
                  ? "border-red-400 focus:border-red-500"
                  : "border-border-default focus:border-teal-700"
              }`}
            />
            {errors.linkedin_url && (
              <p
                id="career-linkedin-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.linkedin_url}
              </p>
            )}
          </div>
        </div>

        {!selectedJob && (
          <div>
            <label
              htmlFor="career-preferred-role"
              className="kicker text-[11px] text-ink-muted"
            >
              Preferred Role / Function{" "}
              <span className="font-normal">(Optional)</span>
            </label>
            <input
              id="career-preferred-role"
              type="text"
              value={form.preferred_role}
              onChange={(e) => update("preferred_role", e.target.value)}
              placeholder="e.g. Talent Acquisition, Payroll Operations, HR Support"
              aria-invalid={!!errors.preferred_role}
              aria-describedby={
                errors.preferred_role ? "career-preferred-role-error" : undefined
              }
              className={`mt-2 w-full rounded-[5px] border bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-teal-700/20 ${
                errors.preferred_role
                  ? "border-red-400 focus:border-red-500"
                  : "border-border-default focus:border-teal-700"
              }`}
            />
            {errors.preferred_role && (
              <p
                id="career-preferred-role-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {errors.preferred_role}
              </p>
            )}
          </div>
        )}

        <div>
          <label
            htmlFor="career-cover-letter"
            className="kicker text-[11px] text-ink-muted"
          >
            Short Note / Cover Letter{" "}
            <span className="font-normal">(Optional)</span>
          </label>
          <textarea
            id="career-cover-letter"
            rows={3}
            value={form.cover_letter}
            onChange={(e) => update("cover_letter", e.target.value)}
            placeholder="Briefly highlight your relevant experience, notice period, or why you'd like to join Thrivera…"
            aria-invalid={!!errors.cover_letter}
            aria-describedby={
              errors.cover_letter ? "career-cover-letter-error" : undefined
            }
            className={`mt-2 w-full resize-y rounded-[5px] border bg-white px-4 py-3 text-sm leading-relaxed text-ink placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-teal-700/20 ${
              errors.cover_letter
                ? "border-red-400 focus:border-red-500"
                : "border-border-default focus:border-teal-700"
            }`}
          />
          {errors.cover_letter && (
            <p
              id="career-cover-letter-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {errors.cover_letter}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="career-resume"
            className="kicker text-[11px] text-ink-muted"
          >
            Upload Resume
          </label>

          <label
            htmlFor="career-resume"
            className={`mt-2 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[10px] border-2 border-dashed px-4 py-6 text-center transition-colors ${
              errors.resume
                ? "border-red-300 bg-red-50/40"
                : form.resume
                ? "border-accent-500/60 bg-accent-50"
                : "border-border-default bg-surface-subtle hover:border-teal-700 hover:bg-accent-50/50"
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
                <p className="text-sm font-semibold text-ink">
                  {form.resume.name}
                </p>
                <p className="text-xs text-ink-muted">
                  {(form.resume.size / 1024).toFixed(0)} KB · click to change
                </p>
              </>
            ) : (
              <>
                <Icon.Upload className="h-6 w-6 text-ink-muted" />
                <p className="text-sm font-semibold text-ink">Click to upload</p>
                <p className="text-xs text-ink-muted">
                  PDF, DOC, or DOCX · up to 4 MB
                </p>
              </>
            )}
          </label>

          {errors.resume && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.resume}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="career-consent"
            className={`flex cursor-pointer items-start gap-3 rounded-[10px] border px-4 py-3 text-xs leading-relaxed transition-colors ${
              errors.consent
                ? "border-red-300 bg-red-50/50 text-ink"
                : "border-border-default bg-surface-subtle/60 text-ink-muted hover:border-navy-900/30"
            }`}
          >
            <input
              id="career-consent"
              name="consent"
              type="checkbox"
              checked={form.consent}
              onChange={(e) => update("consent", e.target.checked)}
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? "career-consent-error" : undefined}
              className="mt-0.5 h-4 w-4 shrink-0 rounded-[2px] border-border-default text-accent-500 accent-accent-500 focus:ring-2 focus:ring-accent-500/30"
            />
            <span>
              I agree to allow Thrivera Staffing Services to review my
              application and contact me regarding career opportunities, in
              accordance with our{" "}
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
            <p
              id="career-consent-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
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
              Submitting…
            </>
          ) : (
            <>
              Submit Application
              <Icon.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>

        <p className="text-xs leading-relaxed text-ink-muted">
          Your details and resume are kept strictly confidential and reviewed
          solely for recruitment purposes.
        </p>
      </form>
    </div>
  );
}
