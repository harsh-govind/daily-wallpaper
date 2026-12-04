import { DEV_ACTIVITY_FIELD_KEYS } from "@/constants/templates/dev-activity/definition";
import type { OptionReader } from "@/lib/templates/options";
import { yearOfDateKey } from "@/lib/utils/date";
import { generateActivityWallpaper } from "@/services/templates/shared/generators/activity";
import { fetchCodeforcesCounts } from "@/services/templates/sources/codeforces";
import { fetchGithubCounts } from "@/services/templates/sources/github/fetch";
import { fetchGitlabCounts } from "@/services/templates/sources/gitlab";
import { fetchLeetcodeCounts } from "@/services/templates/sources/leetcode";
import type { ActivityCounts } from "@/types/templates/activity";
import type { DateRange } from "@/types/templates/ranges";
import type {
  TemplateLoadContext,
  TemplateResult,
  TemplateServerModule,
} from "@/types/templates/render";

type Platform = {
  key: string;
  label: string;
  fetch: (username: string, range: DateRange) => Promise<ActivityCounts | null>;
};

const PLATFORMS: Platform[] = [
  {
    key: DEV_ACTIVITY_FIELD_KEYS.github,
    label: "GitHub",
    fetch: (username, range) => fetchGithubCounts(username, range.start, range.end),
  },
  { key: DEV_ACTIVITY_FIELD_KEYS.gitlab, label: "GitLab", fetch: (username) => fetchGitlabCounts(username) },
  {
    key: DEV_ACTIVITY_FIELD_KEYS.leetcode,
    label: "LeetCode",
    fetch: (username, range) =>
      fetchLeetcodeCounts(
        username,
        [...new Set([yearOfDateKey(range.start), yearOfDateKey(range.end)])],
      ),
  },
  {
    key: DEV_ACTIVITY_FIELD_KEYS.codeforces,
    label: "Codeforces",
    fetch: (username) => fetchCodeforcesCounts(username),
  },
];

function sumInRange(counts: ActivityCounts, range: DateRange) {
  let total = 0;

  for (const [date, count] of counts) {
    if (date >= range.start && date <= range.end) {
      total += count;
    }
  }

  return total;
}

async function generate(options: OptionReader, context: TemplateLoadContext): Promise<TemplateResult> {
  const accounts = PLATFORMS.flatMap((platform) => {
    const username = options.string(platform.key);
    return username ? [{ platform, username }] : [];
  });

  if (!accounts.length && !context.sample) {
    return { ok: false, status: 400, error: "Add at least one username." };
  }

  const breakdown: string[] = [];

  return generateActivityWallpaper({
    options,
    context,
    notFoundError: "Could not load activity for any of these accounts.",
    unit: { singular: "contribution", plural: "contributions" },
    fileLabel: accounts.map((account) => account.username).join("-") || "sample",
    secondLine: () =>
      options.boolean(DEV_ACTIVITY_FIELD_KEYS.breakdown) && breakdown.length
        ? breakdown.join(" · ")
        : null,
    fetchCounts: async (range) => {
      const results = await Promise.all(
        accounts.map(async ({ platform, username }) => ({
          platform,
          counts: await platform.fetch(username, range).catch(() => null),
        })),
      );
      const loaded = results.filter((entry) => entry.counts);

      if (!loaded.length) {
        return null;
      }

      const merged: ActivityCounts = new Map();

      for (const { platform, counts } of loaded) {
        for (const [date, count] of counts ?? []) {
          merged.set(date, (merged.get(date) ?? 0) + count);
        }

        breakdown.push(`${platform.label} ${sumInRange(counts ?? new Map(), range).toLocaleString("en-US")}`);
      }

      return merged;
    },
  });
}

export const DEV_ACTIVITY_SERVER_MODULE: TemplateServerModule = { generate };
