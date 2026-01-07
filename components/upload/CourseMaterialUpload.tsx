"use client";

import { useState } from "react";
import { UploadDropzone } from "@/providers/UploadThingProvider";
import { FileText, Upload, X } from "lucide-react";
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
  const [uploadedFiles, setUploadedFiles] = useState<
    Array<{ url: string; name: string }>
  >([]);

  const handleUploadComplete = (res: any) => {
    const newFiles = res.map((file: any) => ({
      url: file.url,
      name: file.name,
    }));
    
    setUploadedFiles(prev => [...prev, ...newFiles]);
    
    const urls = newFiles.map(f => f.url);
    const fileNames = newFiles.map(f => f.name);
    onUploadComplete(urls, fileNames);
  };

  const removeFile = (index: number) => {
    const newFiles = [...uploadedFiles];
    newFiles.splice(index, 1);
    setUploadedFiles(newFiles);
  };

  return (
    <div className="space-y-4">
      {uploadedFiles.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-medium">Recently Uploaded</h4>
          {uploadedFiles.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="font-medium text-sm">{file.name}</p>
                  <a
                    href={file.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-blue-500 hover:underline"
                  >
                    View file
                  </a>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeFile(index)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}

      {uploadedFiles.length < maxFiles && (
        <UploadDropzone
          endpoint="courseMaterialUploader"
          onClientUploadComplete={handleUploadComplete}
          onUploadError={(error: Error) => {
            alert(`Upload failed: ${error.message}`);
          }}
          input={{
            metadata: {
              courseId,
              lessonId,
              type: "material",
            },
          }}
          config={{
            mode: "auto",
            appendOnPaste: true,
          }}
          appearance={{
            container:
              "border-2 border-dashed border-gray-300 rounded-lg cursor-pointer",
            uploadIcon: "text-gray-400",
            label: "text-gray-700 font-medium",
            allowedContent: "text-gray-500 text-xs",
            button: "bg-blue-500 text-white px-4 py-2 rounded-md",
          }}
        />
      )}

      {uploadedFiles.length >= maxFiles && (
        <div className="text-center p-4 border rounded-lg bg-yellow-50">
          <p className="text-yellow-700">
            Maximum {maxFiles} files reached. Remove some files to upload more.
          </p>
        </div>
      )}
    </div>
  );
}