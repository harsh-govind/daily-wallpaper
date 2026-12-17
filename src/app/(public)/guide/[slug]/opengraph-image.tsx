import { notFound } from "next/navigation";

import { renderOgCard } from "@/components/brand/og-card";
import { APP_TAGLINE, OG_IMAGE_SIZE } from "@/constants/app/site";
import { GUIDE_ARTICLES } from "@/constants/seo/guides";
import type { GuideRouteProps } from "@/types/seo/routes";

export const size = OG_IMAGE_SIZE;

export const contentType = "image/png";

export const alt = APP_TAGLINE;

export function generateStaticParams() {
  return GUIDE_ARTICLES.map((guide) => ({ slug: guide.slug }));
}

export default async function GuideOpenGraphImage({ params }: GuideRouteProps) {
  const { slug } = await params;
  const guide = GUIDE_ARTICLES.find((article) => article.slug === slug);
  if (!guide) notFound();

  return renderOgCard({ title: guide.title, subtitle: guide.description });
}
