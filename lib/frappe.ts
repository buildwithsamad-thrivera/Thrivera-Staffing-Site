// Server-only Frappe client helper. Never import this file from Client Components.

export interface FrappeConfig {
  url: string;
  apiKey: string;
  apiSecret: string;
}

export interface JobSalary {
  min?: number | null;
  max?: number | null;
  lower_range?: number | null;
  upper_range?: number | null;
  currency?: string | null;
  period?: string | null;
  salary_per?: string | null;
  display?: string | null;
  formatted?: string | null;
}

export interface JobOpeningSummary {
  id: string;
  slug?: string | null;
  title: string;
  department?: string | null;
  location?: string | null;
  employment_type?: string | null;
  posted_on?: string | null;
  closes_on?: string | null;
  salary?: JobSalary | string | null;
  applications_received?: number | null;
  vacancies?: number | null;
  summary?: string | null;
  status?: string | null;
}

export interface JobOpeningDetail extends JobOpeningSummary {
  description_html: string;
  designation?: string | null;
  experience?: string | null;
  company?: string | null;
  responsibilities?: string[] | null;
  requirements?: string[] | null;
}

export interface JobsFacets {
  departments: string[];
  locations: string[];
  employment_types: string[];
}

export interface JobsResponse {
  ok: true;
  total: number;
  page: number;
  page_size: number;
  facets: JobsFacets;
  openings: JobOpeningSummary[];
}

export type ApiSuccess<T extends Record<string, unknown> = Record<string, unknown>> = {
  ok: true;
  message?: string;
} & T;

export interface ApiError {
  ok: false;
  code: string;
  message: string;
  details?: Record<string, string>;
}

export interface FrappeResult<T> {
  status: number;
  data: T | ApiError;
}

const FRAPPE_TIMEOUT_MS = 15_000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Reads and validates server-only Frappe credentials from process.env.
 * Returns null when any required variable is missing so build-time or
 * unconfigured environments fail gracefully.
 */
export function getFrappeConfig(): FrappeConfig | null {
  const rawUrl = process.env.FRAPPE_API_URL?.trim();
  const apiKey = process.env.FRAPPE_API_KEY?.trim();
  const apiSecret = process.env.FRAPPE_API_SECRET?.trim();

  if (!rawUrl || !apiKey || !apiSecret) {
    return null;
  }

  return {
    url: rawUrl.replace(/\/+$/, ""),
    apiKey,
    apiSecret,
  };
}

/**
 * Extracts the real visitor IP from proxy headers (`x-forwarded-for`, `x-real-ip`)
 * so Frappe can enforce per-IP rate limiting accurately behind Vercel/reverse proxies.
 */
export function extractClientIp(req: Request): string | null {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor
      .split(",")
      .map((part) => part.trim())
      .find(Boolean);
    if (firstIp) return firstIp;
  }

  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return null;
}

function buildHeaders(
  config: FrappeConfig,
  clientIp?: string | null,
  extraHeaders?: Record<string, string>
): HeadersInit {
  const headers: Record<string, string> = {
    Authorization: `token ${config.apiKey}:${config.apiSecret}`,
    Accept: "application/json",
    ...extraHeaders,
  };

  if (clientIp) {
    headers["X-Client-IP"] = clientIp;
  }

  return headers;
}

function extractFrappeServerMessage(raw: Record<string, unknown>): string | null {
  const serverMessages = raw._server_messages;
  if (typeof serverMessages === "string" && serverMessages.trim()) {
    try {
      const parsed = JSON.parse(serverMessages);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const first = parsed[0];
        if (typeof first === "string") {
          try {
            const inner = JSON.parse(first);
            if (isRecord(inner) && typeof inner.message === "string") {
              return inner.message.replace(/<[^>]+>/g, "").trim();
            }
          } catch {
            return first.replace(/<[^>]+>/g, "").trim();
          }
        }
      }
    } catch {
      // Ignore malformed _server_messages
    }
  }

  if (typeof raw.exception === "string" && raw.exception.trim()) {
    const parts = raw.exception.split(":");
    return parts.slice(1).join(":").trim() || raw.exception.trim();
  }

  return null;
}

/**
 * Unwraps Frappe's `{ message: ... }` envelope while preserving explicit
 * `{ ok: false, code, message, details }` payloads and HTTP status codes.
 */
async function parseFrappeResponse<T>(res: Response): Promise<FrappeResult<T>> {
  const status = res.status || 500;
  let parsed: unknown = null;

  try {
    const text = await res.text();
    if (text) {
      parsed = JSON.parse(text);
    }
  } catch {
    return {
      status: res.ok ? 502 : status,
      data: {
        ok: false,
        code: "INVALID_BACKEND_RESPONSE",
        message: "Received an invalid response from the backend service.",
      },
    };
  }

  let unwrapped: unknown = parsed;
  if (isRecord(parsed) && "message" in parsed && !("ok" in parsed)) {
    const inner = parsed.message;
    if (inner !== undefined && inner !== null) {
      unwrapped = inner;
    }
  }

  if (isRecord(unwrapped)) {
    if (unwrapped.ok === false) {
      const errStatus = res.ok ? statusForErrorCode(unwrapped.code) : status;
      return {
        status: errStatus,
        data: {
          ok: false,
          code: typeof unwrapped.code === "string" ? unwrapped.code : "REQUEST_FAILED",
          message:
            typeof unwrapped.message === "string" && unwrapped.message.trim()
              ? unwrapped.message
              : "Request could not be completed.",
          ...(isRecord(unwrapped.details)
            ? { details: normalizeDetails(unwrapped.details) }
            : {}),
        },
      };
    }

    if (!res.ok) {
      const serverMsg = extractFrappeServerMessage(unwrapped);
      return {
        status,
        data: {
          ok: false,
          code: typeof unwrapped.code === "string" ? unwrapped.code : "FRAPPE_ERROR",
          message:
            (typeof unwrapped.message === "string" && unwrapped.message.trim()
              ? unwrapped.message
              : serverMsg) || `Backend request failed (${status}).`,
          ...(isRecord(unwrapped.details)
            ? { details: normalizeDetails(unwrapped.details) }
            : {}),
        },
      };
    }

    return {
      status,
      data: unwrapped as T,
    };
  }

  if (!res.ok) {
    return {
      status,
      data: {
        ok: false,
        code: "FRAPPE_ERROR",
        message:
          typeof unwrapped === "string" && unwrapped.trim()
            ? unwrapped
            : `Backend request failed (${status}).`,
      },
    };
  }

  return {
    status,
    data: (unwrapped ?? { ok: true }) as T,
  };
}

function normalizeDetails(raw: Record<string, unknown>): Record<string, string> {
  const details: Record<string, string> = {};
  for (const [key, value] of Object.entries(raw)) {
    if (typeof value === "string" && value.trim()) {
      details[key] = value;
    } else if (Array.isArray(value) && typeof value[0] === "string") {
      details[key] = value[0];
    }
  }
  return details;
}

function statusForErrorCode(code: unknown): number {
  switch (code) {
    case "VALIDATION_ERROR":
    case "INVALID_INPUT":
    case "INVALID_FILE":
      return 400;
    case "NOT_FOUND":
      return 404;
    case "DUPLICATE_APPLICATION":
    case "DUPLICATE_INQUIRY":
      return 409;
    case "OPENING_CLOSED":
      return 410;
    case "RATE_LIMITED":
      return 429;
    default:
      return 400;
  }
}

function mapFetchError(err: unknown): FrappeResult<never> {
  if (err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError")) {
    return {
      status: 503,
      data: {
        ok: false,
        code: "FRAPPE_TIMEOUT",
        message: "The server took too long to respond. Please try again in a moment.",
      },
    };
  }

  return {
    status: 503,
    data: {
      ok: false,
      code: "FRAPPE_UNAVAILABLE",
      message: "Service is temporarily unavailable. Please try again shortly.",
    },
  };
}

function buildMethodUrl(
  baseUrl: string,
  methodPath: string,
  params?: Record<string, string | number | boolean | undefined | null>
): string {
  const cleanMethod = methodPath.replace(/^\/+/, "");
  const path = cleanMethod.startsWith("api/method/")
    ? `/${cleanMethod}`
    : `/api/method/${cleanMethod}`;
  const url = new URL(`${baseUrl}${path}`);

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, String(value));
      }
    }
  }

  return url.toString();
}

export async function frappeGet<T = unknown>(
  methodPath: string,
  params?: Record<string, string | number | boolean | undefined | null>,
  clientIp?: string | null
): Promise<FrappeResult<T>> {
  const config = getFrappeConfig();
  if (!config) {
    return {
      status: 503,
      data: {
        ok: false,
        code: "FRAPPE_NOT_CONFIGURED",
        message: "Backend integration is not configured yet.",
      },
    };
  }

  const endpoint = buildMethodUrl(config.url, methodPath, params);

  try {
    const res = await fetch(endpoint, {
      method: "GET",
      headers: buildHeaders(config, clientIp),
      cache: "no-store",
      signal: AbortSignal.timeout(FRAPPE_TIMEOUT_MS),
    });
    return await parseFrappeResponse<T>(res);
  } catch (err) {
    return mapFetchError(err);
  }
}

export async function frappePostForm<T = unknown>(
  methodPath: string,
  body: FormData | Record<string, unknown>,
  clientIp?: string | null
): Promise<FrappeResult<T>> {
  const config = getFrappeConfig();
  if (!config) {
    return {
      status: 503,
      data: {
        ok: false,
        code: "FRAPPE_NOT_CONFIGURED",
        message: "Backend integration is not configured yet.",
      },
    };
  }

  const endpoint = buildMethodUrl(config.url, methodPath);
  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: buildHeaders(
        config,
        clientIp,
        isFormData ? undefined : { "Content-Type": "application/json" }
      ),
      body: isFormData ? body : JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(FRAPPE_TIMEOUT_MS),
    });
    return await parseFrappeResponse<T>(res);
  } catch (err) {
    return mapFetchError(err);
  }
}
