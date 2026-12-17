import { NextRequest, NextResponse } from "next/server";
import {
  extractClientIp,
  frappePostForm,
  type ApiSuccess,
} from "@/lib/frappe";

interface ContactBody {
  full_name?: unknown;
  email?: unknown;
  phone?: unknown;
  company?: unknown;
  service?: unknown;
  headcount?: unknown;
  city?: unknown;
  message?: unknown;
  consent?: unknown;
  website_hp?: unknown;
  source_page?: unknown;
  utm_source?: unknown;
  utm_medium?: unknown;
  utm_campaign?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s()-]{7,}$/;

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function asConsentBoolean(value: unknown): boolean {
  return value === true || value === "true" || value === "1" || value === 1;
}

export async function POST(req: NextRequest) {
  let body: ContactBody;
  try {
    const parsed: unknown = await req.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        {
          ok: false,
          code: "INVALID_JSON",
          message: "Invalid request payload.",
        },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }
    body = parsed as ContactBody;
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "INVALID_JSON",
        message: "Invalid request payload.",
      },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const full_name = asString(body.full_name);
  const company = asString(body.company);
  const email = asString(body.email);
  const phone = asString(body.phone);
  const service = asString(body.service);
  const headcount = asString(body.headcount);
  const city = asString(body.city);
  const message = asString(body.message);
  const consent = asConsentBoolean(body.consent);
  const website_hp = asString(body.website_hp);
  const source_page = asString(body.source_page);
  const utm_source = asString(body.utm_source);
  const utm_medium = asString(body.utm_medium);
  const utm_campaign = asString(body.utm_campaign);

  const details: Record<string, string> = {};
  if (!full_name) details.full_name = "Please enter your full name.";
  if (!company) details.company = "Please enter your company name.";
  if (!email) details.email = "Work email address is required.";
  else if (!EMAIL_RE.test(email)) details.email = "Enter a valid email address.";
  if (!phone) details.phone = "Mobile number is required.";
  else if (!PHONE_RE.test(phone)) details.phone = "Enter a valid mobile number.";
  if (!service) details.service = "Please select a service.";
  if (city.length > 100) details.city = "City / location must be 100 characters or fewer.";
  if (headcount.length > 60) details.headcount = "Estimated headcount must be 60 characters or fewer.";
  if (!message) details.message = "Please tell us about your requirement.";
  if (!consent) details.consent = "Please confirm consent so we can contact you.";

  if (Object.keys(details).length > 0) {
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

  const clientIp = extractClientIp(req);
  const result = await frappePostForm<ApiSuccess<{ inquiry_id: string }>>(
    "thrivera_website.api.contact.submit_inquiry",
    {
      full_name,
      email,
      phone,
      company,
      service,
      headcount,
      city,
      message,
      consent,
      website_hp,
      source_page,
      utm_source,
      utm_medium,
      utm_campaign,
    },
    clientIp
  );

  return NextResponse.json(result.data, {
    status: result.status,
    headers: { "Cache-Control": "no-store" },
  });
}
