import { NextRequest, NextResponse } from "next/server";
import { extractClientIp, frappeGet, type JobsResponse } from "@/lib/frappe";

const ALLOWED_PARAMS = [
  "department",
  "location",
  "employment_type",
  "search",
  "page",
  "page_size",
] as const;

export async function GET(req: NextRequest) {
  const clientIp = extractClientIp(req);
  const searchParams = req.nextUrl.searchParams;
  const query: Record<string, string> = {};

  for (const key of ALLOWED_PARAMS) {
    const val = searchParams.get(key)?.trim();
    if (val) {
      query[key] = val;
    }
  }

  const result = await frappeGet<JobsResponse>(
    "thrivera_website.api.jobs.get_openings",
    query,
    clientIp
  );

  const isSuccess = result.status >= 200 && result.status < 300 && result.data.ok !== false;

  return NextResponse.json(result.data, {
    status: result.status,
    headers: {
      "Cache-Control": isSuccess
        ? "public, s-maxage=60, stale-while-revalidate=300"
        : "no-store",
    },
  });
}
