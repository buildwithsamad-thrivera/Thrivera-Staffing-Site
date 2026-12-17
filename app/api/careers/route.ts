import { NextRequest, NextResponse } from "next/server";
import {
  extractClientIp,
  frappePostForm,
  type ApiSuccess,
} from "@/lib/frappe";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s()-]{7,}$/;
const RESUME_EXT_RE = /\.(pdf|doc|docx)$/i;
const MAX_RESUME_BYTES = 4 * 1024 * 1024; // 4 MB

const TEXT_FIELDS = [
  "full_name",
  "email",
  "phone",
  "job_opening",
  "location",
  "experience",
  "preferred_role",
  "linkedin_url",
  "cover_letter",
  "website_hp",
  "source_page",
  "utm_source",
  "utm_medium",
  "utm_campaign",
] as const;

function readFormText(formData: FormData, key: string): string {
  const val = formData.get(key);
  return typeof val === "string" ? val.trim() : "";
}

export async function POST(req: NextRequest) {
  let incoming: FormData;
  try {
    incoming = await req.formData();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "INVALID_FORM_DATA",
        message: "Invalid multipart form submission.",
      },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const full_name = readFormText(incoming, "full_name");
  const email = readFormText(incoming, "email");
  const phone = readFormText(incoming, "phone");
  const consentRaw = readFormText(incoming, "consent").toLowerCase();
  const consent = consentRaw === "true" || consentRaw === "1" || consentRaw === "on";
  const resumeEntry = incoming.get("resume");

  const details: Record<string, string> = {};
  if (!full_name) details.full_name = "Please enter your full name.";
  if (!phone) details.phone = "Mobile number is required.";
  else if (!PHONE_RE.test(phone)) details.phone = "Enter a valid mobile number.";
  if (!email) details.email = "Email address is required.";
  else if (!EMAIL_RE.test(email)) details.email = "Enter a valid email address.";
  if (!consent) details.consent = "Please confirm consent to submit your application.";

  if (!(resumeEntry instanceof File) || resumeEntry.size === 0) {
    details.resume = "Please upload your resume.";
  } else if (!RESUME_EXT_RE.test(resumeEntry.name)) {
    details.resume = "Only PDF, DOC, or DOCX files are accepted.";
  } else if (resumeEntry.size > MAX_RESUME_BYTES) {
    details.resume = "Resume file size must be 4 MB or under.";
  }

  if (Object.keys(details).length > 0 || !(resumeEntry instanceof File)) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please check the highlighted fields and try again.",
        details,
      },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const outgoing = new FormData();
  for (const field of TEXT_FIELDS) {
    const val = readFormText(incoming, field);
    if (val || field === "website_hp") {
      outgoing.append(field, val);
    }
  }
  outgoing.append("consent", consent ? "1" : "0");
  outgoing.append("resume", resumeEntry, resumeEntry.name);

  const clientIp = extractClientIp(req);
  const result = await frappePostForm<
    ApiSuccess<{ application_id: string; job_opening?: string | null }>
  >("thrivera_website.api.careers.submit_application", outgoing, clientIp);

  return NextResponse.json(result.data, {
    status: result.status,
    headers: { "Cache-Control": "no-store" },
  });
}
