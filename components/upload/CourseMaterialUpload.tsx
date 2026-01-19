// components/upload/CourseMaterialUpload.tsx
"use client";

import { useState } from "react";
import { UploadDropzone } from "@/lib/uploadthing-components";
import { FileText, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CourseMaterialUploadProps {
  courseId: string;
  lessonId: string;
  onUploadComplete: (urls: string[], fileNames: string[]) => void;
  maxFiles?: number;
}

export function CourseMaterialUpload({
  courseId,
  lessonId,
  onUploadComplete,
  maxFiles = 10,
}: CourseMaterialUploadProps) {
  const [uploadedFiles, setUploadedFiles] = useState<Array<{ url: string; name: string }>>([]);

  const handleUploadComplete = (res: any[]) => {
    const newFiles = res.map((file) => ({
      url: file.url,
      name: file.name || "uploaded-file",
    }));

    const updatedFiles = [...uploadedFiles, ...newFiles];
    setUploadedFiles(updatedFiles);

    const urls = newFiles.map((f) => f.url);
    const fileNames = newFiles.map((f) => f.name);
    onUploadComplete(urls, fileNames);
  };

  const removeFile = (index: number) => {
    const newFiles = uploadedFiles.filter((_, i) => i !== index);
    setUploadedFiles(newFiles);
  };

  const canUploadMore = uploadedFiles.length < maxFiles;

  return (
    <div className="space-y-8">
      {/* Uploaded Files List */}
      {uploadedFiles.length > 0 && (
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
            Uploaded Materials ({uploadedFiles.length}/{maxFiles})
          </h4>
          <div className="space-y-3">
            {uploadedFiles.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center gap-4">
                  <FileText className="h-8 w-8 text-blue-500" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{file.name}</p>
                    <a
                      href={file.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:underline"
                    >
                      Open file
                    </a>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeFile(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upload Zone */}
      {canUploadMore && (
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-12 text-center hover:border-blue-400 dark:hover:border-blue-600 transition-colors">
          <FileText className="mx-auto h-16 w-16 text-gray-400 mb-6" />
          <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
            Upload Course Materials
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            Add PDFs, Word docs, PowerPoint, or ZIP files
          </p>
          <p className="text-xs text-gray-500 mb-8">
            Up to {maxFiles - uploadedFiles.length} more files • Max 16MB each
          </p>

          <UploadDropzone
            endpoint="courseMaterialUploader"
            onClientUploadComplete={handleUploadComplete}
            onUploadError={(error) => {
              alert(`Upload failed: ${error.message}`);
            }}
            // No `input` prop — metadata is handled server-side in middleware
            appearance={{
              button:
                "bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-4 rounded-lg text-base shadow-md transition-all",
              container: "flex flex-col items-center",
              allowedContent: "text-sm text-gray-500 mt-4",
              label: "text-lg font-medium text-gray-700 dark:text-gray-300",
              uploadIcon: "w-16 h-16 text-gray-400",
            }}
          />
        </div>
      )}

      {/* Max Files Reached Message */}
      {!canUploadMore && uploadedFiles.length > 0 && (
        <div className="p-6 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg text-center">
          <p className="text-amber-800 dark:text-amber-300 font-medium">
            Maximum {maxFiles} files reached
          </p>
          <p className="text-sm text-amber-700 dark:text-amber-400 mt-1">
            Remove some files to upload more
          </p>
        </div>
      )}
    </div>
  );
}
