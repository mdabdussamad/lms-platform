// components/hooks/useUploadThings.ts
"use client";

import { generateReactHelpers } from "@uploadthing/react";
import type { OurFileRouter } from "@/lib/uploadthing";

// Create the hook helpers with your router type
export const { useUploadThing } = generateReactHelpers<OurFileRouter>();
