"use client";

import { forwardRef } from "react";
import { UploadDropzone as UploadDropzoneBase } from "@uploadthing/react";
import type { OurFileRouter } from "@/lib/uploadthing";

interface UploadDropzoneCustomProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof UploadDropzoneBase<OurFileRouter>>,
    "endpoint"
  > {
  endpoint: keyof OurFileRouter;
}

export const UploadDropzoneCustom = forwardRef<
  HTMLDivElement,
  UploadDropzoneCustomProps
>(({ endpoint, ...props }, ref) => {
  return (
    <UploadDropzoneBase<OurFileRouter>
      ref={ref}
      endpoint={endpoint}
      {...props}
    />
  );
});

UploadDropzoneCustom.displayName = "UploadDropzoneCustom";