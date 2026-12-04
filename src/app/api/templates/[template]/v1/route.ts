import type { NextRequest } from "next/server";

import { createTemplateResponse } from "@/services/templates/handler";

export const runtime = "nodejs";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ template: string }> },
) {
  const { template } = await params;
  return createTemplateResponse(template, request.nextUrl.searchParams);
}
