"use client";

import { forwardRef } from "react";
import { UploadButton as UploadButtonBase } from "@uploadthing/react";
import type { OurFileRouter } from "@/lib/uploadthing";

interface UploadButtonCustomProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof UploadButtonBase<OurFileRouter>>,
    "endpoint"
  > {
  endpoint: keyof OurFileRouter;
}

export const UploadButtonCustom = forwardRef<
  HTMLButtonElement,
  UploadButtonCustomProps
>(({ endpoint, ...props }, ref) => {
  return (
    <UploadButtonBase<OurFileRouter>
      ref={ref}
      endpoint={endpoint}
      {...props}
    />
  );
});

UploadButtonCustom.displayName = "UploadButtonCustom";