// lib/file-utils.ts
import { UTApi } from "uploadthing/server";

const utapi = new UTApi();

/**
 * Delete one or multiple files from UploadThing
 */
export async function deleteFiles(fileKeys: string | string[]) {
  try {
    const keys = Array.isArray(fileKeys) ? fileKeys : [fileKeys];
    const result = await utapi.deleteFiles(keys);
    return { success: true, result };
  } catch (error) {
    console.error("Failed to delete files:", error);
    return { success: false, error };
  }
}

/**
 * Rename a file
 */
export async function renameFile(fileKey: string, newName: string) {
  try {
    const result = await utapi.renameFiles([{ fileKey, newName }]);
    return { success: true, result };
  } catch (error) {
    console.error("Failed to rename file:", error);
    return { success: false, error };
  }
}

/**
 * Get a temporary signed URL for a file (expires after specified time)
 */
export async function getSignedUrl(
  fileKey: string,
  expiresInSeconds: number = 3600, // default 1 hour
) {
  try {
    const url = await utapi.getSignedURL(fileKey, {
      expiresIn: expiresInSeconds,
    });
    return { success: true, url };
  } catch (error) {
    console.error("Failed to get signed URL:", error);
    return { success: false, error };
  }
}

/**
 * List uploaded files (only available on paid plans)
 */
export async function listFiles(options?: { limit?: number; offset?: number }) {
  try {
    // Type guard — listFiles only exists on paid plans
    if (typeof (utapi as any).listFiles === "function") {
      const result = await (utapi as any).listFiles(options);
      return { success: true, result };
    }
    return { success: false, error: "listFiles not available on your plan" };
  } catch (error) {
    console.error("Failed to list files:", error);
    return { success: false, error };
  }
}
