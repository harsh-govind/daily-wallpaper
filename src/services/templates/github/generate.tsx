import { GITHUB_FIELD_KEYS } from "@/constants/templates/github/definition";
import type { OptionReader } from "@/lib/templates/options";
import { generateActivityWallpaper } from "@/services/templates/shared/generators/activity";
import { fetchGithubCounts } from "@/services/templates/sources/github/fetch";
import type { TemplateLoadContext, TemplateServerModule } from "@/types/templates/render";

async function generate(options: OptionReader, context: TemplateLoadContext) {
  const username = options.string(GITHUB_FIELD_KEYS.username) || "octocat";

  return generateActivityWallpaper({
    options,
    context,
    fetchCounts: (range) => fetchGithubCounts(username, range.start, range.end),
    notFoundError: `Could not load GitHub contributions for "${username}".`,
    unit: { singular: "contribution", plural: "contributions" },
    fileLabel: username,
  });
}

export const GITHUB_SERVER_MODULE: TemplateServerModule = { generate };
