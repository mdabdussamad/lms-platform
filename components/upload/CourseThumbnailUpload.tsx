// components/upload/CourseThumbnailUpload.tsx
"use client";

import { useEffect, useState } from "react";
import { UploadButton } from "@/lib/uploadthing-components";
import { ImageIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CourseThumbnailUploadProps {
   value?: string; 
  onChange?: (url: string) => void;
  existingUrl?: string;
  courseId?: string;
}

export function CourseThumbnailUpload({
  value,
  onChange,
  existingUrl,
  courseId,
}: CourseThumbnailUploadProps) {
  const [preview, setPreview] = useState(existingUrl || value || null);

useEffect(() => {
    setPreview(value || existingUrl || null);
  }, [value, existingUrl]);

  const handleUploadComplete = (res: any[]) => {
    const url = res?.[0]?.url;
    if (url) {
      setPreview(url);
      onChange?.(url);
    }
  };

  const handleRemove = () => {
    setPreview(null);
    onChange?.("");
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="text-base font-semibold text-gray-900 dark:text-white mb-2 block">
          Course Thumbnail
        </label>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
          Square image displayed in course cards and listings
          <br />
          Recommended: 1280×720px or 1:1 ratio • Max 4MB
        </p>
      </div>

      {preview ? (
        <div className="relative inline-block group">
          <img
            src={preview}
            alt="Course thumbnail preview"
            className="w-64 h-64 object-cover rounded-xl shadow-lg border border-gray-200 dark:border-gray-700"
          />
          <div className="absolute inset-0 bg-black/40 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Button variant="destructive" size="lg" onClick={handleRemove} className="shadow-xl">
              <X className="h-5 w-5 mr-2" />
              Remove Thumbnail
            </Button>
          </div>
        </div>
      ) : (
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-10 text-center hover:border-green-400 dark:hover:border-green-600 transition-colors">
          <ImageIcon className="mx-auto h-16 w-16 text-gray-400 mb-6" />
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
            Upload Course Thumbnail
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-8">
            Choose a high-quality square image
          </p>

          <UploadButton
            endpoint="courseImageUploader"
            onClientUploadComplete={handleUploadComplete}
            onUploadError={(err) => alert(`Upload failed: ${err.message}`)}
            // Generated component does NOT support `input` prop
            // Metadata is handled in middleware on server
            appearance={{
              button:
                "bg-green-600 hover:bg-green-700 text-white font-medium px-8 py-4 rounded-lg text-base shadow-md transition-all",
              container: "flex flex-col items-center",
              allowedContent: "hidden",
            }}
          />
        </div>
      )}
    </div>
  );
}
