// components/hooks/useUpload.ts
"use client";
import { useState } from "react";
import { generateReactHelpers } from "@uploadthing/react";
import type { OurFileRouter } from "@/lib/uploadthing";

const { useUploadThing } = generateReactHelpers<OurFileRouter>();

interface UseUploadOptions {
  onSuccess?: (urls: string[], metadata?: any) => void;
  onError?: (error: Error) => void;
  onProgress?: (progress: number) => void;
}

export function useUpload(endpoint: keyof OurFileRouter, options: UseUploadOptions = {}) {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);

  const { startUpload, isUploading: utIsUploading } = useUploadThing(endpoint, {
    onClientUploadComplete: (res) => {
      setIsUploading(false);
      const urls = res?.map((r) => r.url) || [];
      setUploadedFiles(urls);
      options.onSuccess?.(urls, res);
    },
    onUploadError: (error) => {
      setIsUploading(false);
      options.onError?.(error);
    },
    onUploadProgress: (progress) => {
      setProgress(progress);
      options.onProgress?.(progress);
    },
  });

  const uploadFiles = async (files: File[], input?: any) => {
    setIsUploading(true);
    setProgress(0);

    try {
      await startUpload(files, input);
    } catch (error) {
      setIsUploading(false);
      throw error;
    }
  };

  const reset = () => {
    setUploadedFiles([]);
    setProgress(0);
  };

  return {
    uploadFiles,
    isUploading: isUploading || utIsUploading,
    progress,
    uploadedFiles,
    reset,
  };
}
