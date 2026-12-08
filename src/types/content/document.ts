export type DocumentSection = {
  title: string;
  paragraphs?: string[];
  steps?: string[];
  bullets?: string[];
};

export type ContentDocument = {
  title: string;
  description: string;
  updated?: string;
  sections: DocumentSection[];
};
