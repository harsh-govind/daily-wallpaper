import type { ReactNode } from "react";

import type { ContentDocument } from "@/types/content/document";

export type ContentPageProps = {
  document: ContentDocument;
  /** Extra numbered rows rendered after the document's own sections. */
  children?: ReactNode;
};
