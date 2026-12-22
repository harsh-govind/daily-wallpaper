import type { ReactNode } from "react";

import type { ContentDocument } from "@/types/content/document";

export type ContentPageProps = {
  document: ContentDocument;
  children?: ReactNode;
};
