import type { OurFileRouter } from "@/lib/uploadthing";

// Extract endpoint names for type safety
export type Endpoint = keyof OurFileRouter;

// Type for upload response
export interface UploadResponse<T = any> {
  url: string;
  name: string;
  size: number;
  type: string;
  customId: string | null;
  key: string;
  serverData?: T;
}

// Type-safe upload complete handler
export type UploadCompleteHandler = (
  res: UploadResponse[] | undefined
) => void;

// Type-safe upload error handler
export type UploadErrorHandler = (error: Error) => void;