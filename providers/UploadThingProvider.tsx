"use client";

import { NextSSRPlugin } from "@uploadthing/react/next-ssr-plugin";
import { extractRouterConfig } from "uploadthing/server";
import { ourFileRouter } from "@/lib/uploadthing";
import { UploadButtonCustom } from "@/components/upload/UploadButtonCustom";
import { UploadDropzoneCustom } from "@/components/upload/UploadDropzoneCustom";

interface UploadThingProviderProps {
  children: React.ReactNode;
}

export function UploadThingProvider({ children }: UploadThingProviderProps) {
  return (
    <>
      <NextSSRPlugin routerConfig={extractRouterConfig(ourFileRouter)} />
      {children}
    </>
  );
}

// Export the typed components
export { UploadButtonCustom as UploadButton, UploadDropzoneCustom as UploadDropzone };