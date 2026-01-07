"use client";

import { useState } from "react";
import { UploadButton } from "@/providers/UploadThingProvider";
import { ImageIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CourseBannerUploadProps {
  onUploadComplete: (url: string) => void;
  existingUrl?: string;
  courseId?: string;
  className?: string;
}

export function CourseBannerUpload({
  onUploadComplete,
  existingUrl,
  courseId,
  className,
}: CourseBannerUploadProps) {
  const [preview, setPreview] = useState(existingUrl);

  const handleUploadComplete = (res: any) => {
    const url = res[0]?.url;
    if (url) {
      setPreview(url);
      onUploadComplete(url);
    }
  };

  const handleRemove = () => {
    setPreview(undefined);
    onUploadComplete("");
  };

  return (
    <div className={cn("space-y-4", className)}>
      {preview ? (
        <div className="relative group">
          <img
            src={preview}
            alt="Course banner"
            className="w-full h-64 object-cover rounded-lg"
          />
          <Button
            type="button"
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={handleRemove}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
          <p className="mt-2 text-sm text-gray-600">
            Upload a course banner image
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Recommended: 1920x1080px, max 4MB
          </p>
          <div className="mt-4">
            <UploadButton
              endpoint="courseImageUploader"
              onClientUploadComplete={handleUploadComplete}
              onUploadError={(error: Error) => {
                alert(`ERROR! ${error.message}`);
              }}
              input={
                courseId
                  ? {
                      metadata: {
                        courseId,
                        type: "banner",
                      },
                    }
                  : undefined
              }
              appearance={{
                button:
                  "ut-ready:bg-blue-600 ut-uploading:cursor-not-allowed bg-blue-500 bg-none after:bg-blue-400",
                container: "w-max flex-col rounded-md",
                allowedContent: "hidden",
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}