// components/upload/CourseBannerUpload.tsx
"use client";

import { useState } from "react";
import { UploadButton } from "@/lib/uploadthing-components";
import { ImageIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CourseBannerUploadProps {
  onUploadComplete: (url: string) => void;
  existingUrl?: string;
  courseId?: string;
}

export function CourseBannerUpload({
  onUploadComplete,
  existingUrl,
  courseId,
}: CourseBannerUploadProps) {
  const [preview, setPreview] = useState(existingUrl || null);

  const handleUploadComplete = (res: any[]) => {
    const url = res?.[0]?.url;
    if (url) {
      setPreview(url);
      onUploadComplete(url);
    }
  };

  const handleRemove = () => {
    setPreview(null);
    onUploadComplete("");
  };

  return (
    <div className="space-y-6">
      {preview ? (
        <div className="relative group rounded-xl overflow-hidden">
          <img src={preview} alt="Banner" className="w-full h-80 object-cover" />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Button variant="destructive" size="lg" onClick={handleRemove}>
              <X className="h-5 w-5 mr-2" />
              Remove Banner
            </Button>
          </div>
        </div>
      ) : (
        <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center">
          <ImageIcon className="mx-auto h-20 w-20 text-gray-400 mb-6" />
          <h3 className="text-xl font-semibold mb-3">Upload Course Banner</h3>
          <p className="text-sm text-gray-600 mb-8">
            Wide image for course header • Recommended 1920×600px
          </p>
          <UploadButton
            endpoint="courseImageUploader"
            onClientUploadComplete={handleUploadComplete}
            onUploadError={(err) => alert(err.message)}
            // ← CORRECT: Use `content` instead of `input` for generated components
            content={
              courseId
                ? {
                    button: ({ ready, isUploading }) =>
                      ready ? "Upload Banner" : isUploading ? "Uploading..." : "Preparing...",
                  }
                : {}
            }
            // Pass metadata via middleware only — no client-side input needed
            appearance={{
              button:
                "bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-medium",
              container: "flex flex-col items-center",
              allowedContent: "hidden",
            }}
          />
        </div>
      )}
    </div>
  );
}
