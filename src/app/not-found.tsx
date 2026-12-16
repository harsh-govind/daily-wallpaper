import type { Metadata } from "next";

import { StatusPage } from "@/components/layout/status-page";
import { STATUS_COPY } from "@/constants/app/shell";
import { PAGE_TITLES } from "@/constants/app/site";

export const metadata: Metadata = { title: PAGE_TITLES.notFound };

export default function NotFound() {
  return (
    <StatusPage
      code={STATUS_COPY.notFoundCode}
      title={STATUS_COPY.notFoundTitle}
      description={STATUS_COPY.notFoundDescription}
    />
  );
}
