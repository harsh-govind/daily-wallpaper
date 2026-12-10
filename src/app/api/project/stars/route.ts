import { STAR_COUNT_CACHE_CONTROL } from "@/constants/app/project";
import { fetchStarCount } from "@/services/project/github-stars";
import type { StarCountResponse } from "@/types/project/stars";

export async function GET() {
  const body: StarCountResponse = { stars: await fetchStarCount() };
  return Response.json(body, { headers: { "Cache-Control": STAR_COUNT_CACHE_CONTROL } });
}
