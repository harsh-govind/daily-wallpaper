import { MAKER_NOTE_COPY, SECTION_IDS } from "@/constants/landing/sections";
import { commitTimeline } from "@/lib/project/commits";
import { fetchRecentCommits } from "@/services/project/recent-commits";

export function ShippedCommitsPlaceholder() {
  return (
    <div aria-hidden="true">
      <p className="text-[15px] leading-[1.4] font-semibold text-lp-ink">{MAKER_NOTE_COPY.shippedRecently}</p>
      <div className="mt-4 h-[232px] border-y border-lp-line" />
    </div>
  );
}

export async function ShippedCommits() {
  const timeline = commitTimeline(await fetchRecentCommits());
  const headingId = `${SECTION_IDS.maker}-shipped`;

  return (
    <div>
      <h3 id={headingId} className="text-[15px] leading-[1.4] font-semibold text-lp-ink">
        {timeline.thisWeek ? MAKER_NOTE_COPY.shippedThisWeek : MAKER_NOTE_COPY.shippedRecently}
      </h3>
      {timeline.items.length ? (
        <ol aria-labelledby={headingId} className="mt-4 divide-y divide-lp-line border-y border-lp-line">
          {timeline.items.map((commit) => (
            <li key={commit.sha}>
              <a
                href={commit.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col gap-1 py-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-lp-focus"
              >
                <span className="text-[15px] leading-[1.45] text-pretty text-lp-ink transition-colors duration-150 ease-lp-out pointer-fine:group-hover:text-lp-ink-2">
                  {commit.subject}
                </span>
                <span className="font-mono text-[13px] leading-[1.5] text-lp-ink-2 tabular-nums">
                  <time dateTime={commit.date}>{commit.ago}</time>
                  {` · ${commit.shortSha}`}
                </span>
              </a>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-4 border-y border-lp-line py-4 text-[15px] leading-[1.55] text-lp-ink-2">{MAKER_NOTE_COPY.empty}</p>
      )}
    </div>
  );
}
