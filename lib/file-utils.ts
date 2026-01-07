import { UTApi } from "uploadthing/server";

// Create an instance of UTApi
const utapi = new UTApi();

/**
 * Delete files from UploadThing
 */
export async function deleteFiles(fileKeys: string | string[]) {
  try {
    const keys = Array.isArray(fileKeys) ? fileKeys : [fileKeys];
    const result = await utapi.deleteFiles(keys);
    return { success: true, data: result };
  } catch (error) {
    console.error("Failed to delete files:", error);
    return { success: false, error };
  }
}

/**
 * Get file info from UploadThing
 */
export async function getFileInfo(fileKey: string) {
  try {
    const result = await utapi.getFileInfo(fileKey);
    return { success: true, data: result };
  } catch (error) {
    console.error("Failed to get file info:", error);
    return { success: false, error };
  }
}

/**
 * List files (if available in your plan)
 * Note: Free tier may not have this API
 */
export async function listFiles(options?: {
  limit?: number;
  offset?: number;
}) {
  try {
    // Check if method exists (depends on your UploadThing plan)
    if ('listFiles' in utapi) {
      const result = await (utapi as any).listFiles(options);
      return { success: true, data: result };
    }
    return { 
      success: false, 
      error: "listFiles API not available in your plan" 
    };
  } catch (error) {
    console.error("Failed to list files:", error);
    return { success: false, error };
  }
}

/**
 * Rename a file
 */
export async function renameFile(fileKey: string, newName: string) {
  try {
    const result = await utapi.renameFiles({
      fileKey,
      newName,
    });
    return { success: true, data: result };
  } catch (error) {
    console.error("Failed to rename file:", error);
    return { success: false, error };
  }
}

/**
 * Get temporary URL for a file (if supported)
 */
export async function getTemporaryUrl(fileKey: string, expiresIn?: number) {
  try {
    const result = await utapi.getSignedURL(fileKey, {
      expiresIn: expiresIn || 3600, // Default 1 hour
    });
    return { success: true, data: result };
  } catch (error) {
    console.error("Failed to get temporary URL:", error);
    return { success: false, error };
  }
}