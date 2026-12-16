"use client";

import { RotateCcw } from "lucide-react";

import { StatusPage } from "@/components/layout/status-page";
import { Button } from "@/components/ui/button";
import { STATUS_COPY } from "@/constants/app/shell";
import type { ErrorPageProps } from "@/types/components/common";

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <StatusPage
      code={error.digest ? `${STATUS_COPY.errorCode} ${error.digest}` : STATUS_COPY.errorCode}
      numeral={STATUS_COPY.errorNumeral}
      title={STATUS_COPY.errorTitle}
      description={STATUS_COPY.errorDescription}
      action={
        <Button size="lg" onClick={reset}>
          <RotateCcw />
          {STATUS_COPY.retry}
        </Button>
      }
    />
  );
}
