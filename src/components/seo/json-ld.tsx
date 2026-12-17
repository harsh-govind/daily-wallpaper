import { serializeJsonLd } from "@/lib/seo/structured-data";
import type { JsonLdValue } from "@/types/seo/content";

export function JsonLd({ data }: { data: JsonLdValue }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
