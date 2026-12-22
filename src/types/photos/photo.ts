export type PhotoVariant = "full" | "preview";

export type PhotoRecord = {
  id: string;
  width: number;
  height: number;
  createdAt: string;
};

export type PreparedPhoto = {
  full: Buffer;
  preview: Buffer;
  width: number;
  height: number;
};

export type PhotoAccess = {
  photoOwnerId?: string | null;
};

export type PhotoRouteContext = {
  params: Promise<{ id: string }>;
};

export type PhotoListResponse = {
  photos?: PhotoRecord[];
  error?: string;
};

export type PhotoResponse = {
  photo?: PhotoRecord;
  error?: string;
};

export type PhotoStorageConfig = {
  endpoint: string;
  bucket: string;
  accessKeyId: string;
  secretAccessKey: string;
};
