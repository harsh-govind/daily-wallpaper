"use client";

import { GithubMark } from "@/components/brand/github-mark";
import { Button } from "@/components/ui/button";
import { GITHUB_REPO, PROJECT_COPY } from "@/constants/app/project";
import { useStarCount } from "@/hooks/project/use-star-count";
import { formatCompactCount } from "@/lib/app/format-count";

export function GithubStarButton() {
  const stars = useStarCount();

  return (
    <Button variant="ghost" size="sm" className="max-md:hidden" asChild>
      <a href={GITHUB_REPO.url} target="_blank" rel="noreferrer" aria-label={PROJECT_COPY.starAria}>
        <GithubMark className="size-4" />
        {PROJECT_COPY.star}
        {stars !== null ? <span className="text-muted-foreground tabular-nums">{formatCompactCount(stars)}</span> : null}
      </a>
    </Button>
  );
}
