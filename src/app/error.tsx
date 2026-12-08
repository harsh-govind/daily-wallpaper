"use client";

import { RotateCcw } from "lucide-react";

import { StatusPage } from "@/components/layout/status-page";
import { Button } from "@/components/ui/button";
import type { ErrorPageProps } from "@/types/components/common";

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <StatusPage
      code={error.digest ? `Error ${error.digest}` : "Error"}
      title="Something went wrong"
      description="An unexpected error stopped this page from loading. Try again, and if it keeps happening, come back in a bit."
      action={
        <Button onClick={reset}>
          <RotateCcw />
          Try again
        </Button>
      }
    />
  );
}
