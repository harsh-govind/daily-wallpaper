import { PHOTO_ERRORS } from "@/constants/photos/photo";

export class PhotoError extends Error {
  constructor(
    readonly reason: keyof typeof PHOTO_ERRORS,
    readonly status: number,
  ) {
    super(PHOTO_ERRORS[reason]);
    this.name = "PhotoError";
  }
}
