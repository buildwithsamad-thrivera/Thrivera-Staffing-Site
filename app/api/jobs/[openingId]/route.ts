import { NextRequest, NextResponse } from "next/server";
import {
  extractClientIp,
  frappeGet,
  type ApiSuccess,
  type JobOpeningDetail,
} from "@/lib/frappe";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ openingId: string }> }
) {
  const { openingId } = await context.params;
  const trimmedId = openingId?.trim();

  if (!trimmedId) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Job opening identifier is required.",
      },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const clientIp = extractClientIp(req);
  const result = await frappeGet<ApiSuccess<{ opening: JobOpeningDetail }>>(
    "thrivera_website.api.jobs.get_opening_detail",
    { opening_id: trimmedId },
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
