import { ROUTES } from "@/constants/app/routes";
import { APP_DESCRIPTION, APP_NAME } from "@/constants/app/site";
import { GITHUB_REPO } from "@/constants/app/project";
import { SHORTCUT_GUIDE } from "@/constants/content/guide";
import { GUIDE_ARTICLES } from "@/constants/seo/guides";
import { TEMPLATE_DEFINITIONS } from "@/constants/templates/registry";
import { guidePath, templatePath } from "@/lib/app/routes";
import { templateSeo } from "@/lib/seo/templates";
import { absoluteUrl } from "@/lib/seo/structured-data";

export const dynamic = "force-static";

/** A plain-text map of the site for AI assistants and answer engines (llmstxt.org). */
export function GET() {
  const lines = [
    `# ${APP_NAME}`,
    "",
    `> ${APP_DESCRIPTION}`,
    "",
    "Daily Wallpaper is free and open source (MIT). Pick a template, customize it and save it. A daily iPhone Shortcuts automation fetches a freshly rendered image from your personal link and sets it as the lock screen. Every template also renders for Mac and PC displays, and a one-line installer for macOS or Windows keeps the desktop wallpaper fresh every few hours. No app, no subscription, no watermark.",
    "",
    "## Templates",
    "",
    ...TEMPLATE_DEFINITIONS.map(
      (template) => `- [${templateSeo(template).heading}](${absoluteUrl(templatePath(template.slug))}): ${template.description}`,
    ),
    "",
    "## Guides",
    "",
    `- [${SHORTCUT_GUIDE.title}](${absoluteUrl(ROUTES.guide)}): ${SHORTCUT_GUIDE.description}`,
    ...GUIDE_ARTICLES.map((guide) => `- [${guide.title}](${absoluteUrl(guidePath(guide.slug))}): ${guide.description}`),
    "",
    "## Optional",
    "",
    `- [Source code on GitHub](${GITHUB_REPO.url})`,
    `- [Privacy policy](${absoluteUrl(ROUTES.privacy)})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=86400" },
  });
}
