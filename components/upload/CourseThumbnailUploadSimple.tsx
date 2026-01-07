// components/upload/CourseThumbnailUploadSimple.tsx
"use client";

import { useState } from "react";
import { UploadButton } from "@/providers/UploadThingProvider";
import { useAppDispatch } from "@/hooks/useAppSelector";
import { showError, showSuccess } from "@/features/ui/uiSlice";
import { ImageIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CourseThumbnailUploadProps {
  onUploadComplete: (url: string) => void;
  existingUrl?: string;
  courseId?: string;
}

export function CourseThumbnailUpload({
  onUploadComplete,
  existingUrl,
  courseId,
}: CourseThumbnailUploadProps) {
  const dispatch = useAppDispatch();
  const [preview, setPreview] = useState(existingUrl);

  const handleUploadComplete = (res: any) => {
    const url = res?.[0]?.url;
    if (url) {
      setPreview(url);
      onUploadComplete(url);
      dispatch(showSuccess("Thumbnail uploaded successfully!"));
    }
  };

  const handleUploadError = (error: Error) => {
    dispatch(showError(`Upload failed: ${error.message}`));
  };

  const handleRemove = () => {
    setPreview(undefined);
    onUploadComplete("");
  };

  return (
    <div className="space-y-4">
      {preview ? (
        <div className="relative group">
          <img
            src={preview}
            alt="Course thumbnail"
            className="w-full h-48 object-cover rounded-lg"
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
            Upload a course thumbnail
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Recommended: 1280x720px, max 4MB
          </p>
          <div className="mt-4">
            <UploadButton
              endpoint="courseImageUploader" // Using simple endpoint
              onClientUploadComplete={handleUploadComplete}
              onUploadError={handleUploadError}
              appearance={{
                button: "bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600",
                allowedContent: "text-xs text-gray-500 mt-2",
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}