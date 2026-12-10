"use client";

import { Star } from "lucide-react";

import { GithubMark } from "@/components/brand/github-mark";
import { Button } from "@/components/ui/button";
import { GITHUB_REPO, PROJECT_COPY } from "@/constants/app/project";
import { useStarCount } from "@/hooks/project/use-star-count";
import { formatCompactCount } from "@/lib/app/format-count";

export function GithubStarButton() {
  const stars = useStarCount();

  return (
    <Button variant="outline" size="sm" asChild>
      <a href={GITHUB_REPO.url} target="_blank" rel="noreferrer" aria-label={PROJECT_COPY.starAria}>
        <GithubMark className="size-4" />
        <span className="max-sm:hidden">{PROJECT_COPY.star}</span>
        {stars !== null ? (
          <span className="flex items-center gap-1 border-l pl-2 tabular-nums text-muted-foreground max-sm:hidden">
            <Star className="size-3.5" />
            {formatCompactCount(stars)}
          </span>
        ) : null}
      </a>
    </Button>
  );
}
