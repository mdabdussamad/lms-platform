"use client";

import { useState } from "react";
import { UploadDropzone } from "@/providers/UploadThingProvider";
import { FileText, Upload, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface AssignmentUploadProps {
  assignmentId: string;
  courseId: string;
  lessonId: string;
  onUploadComplete: (url: string, fileName: string) => void;
  maxFiles?: number;
  allowedTypes?: string[];
}

export function AssignmentUpload({
  assignmentId,
  courseId,
  lessonId,
  onUploadComplete,
  maxFiles = 1,
  allowedTypes = ["pdf", "doc", "docx", "zip"],
}: AssignmentUploadProps) {
  const [uploadedFiles, setUploadedFiles] = useState<
    Array<{ url: string; name: string }>
  >([]);

  const handleUploadComplete = (res: any) => {
    const newFiles = res.map((file: any) => ({
      url: file.url,
      name: file.name,
    }));
    
    setUploadedFiles(newFiles);
    
    if (newFiles[0]) {
      onUploadComplete(newFiles[0].url, newFiles[0].name);
    }
  };

  const removeFile = (index: number) => {
    const newFiles = [...uploadedFiles];
    newFiles.splice(index, 1);
    setUploadedFiles(newFiles);
  };

  return (
    <div className="space-y-4">
      {uploadedFiles.length > 0 ? (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Check className="h-5 w-5 text-green-500" />
            <span className="font-medium">Submission uploaded</span>
          </div>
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
          <Button
            variant="outline"
            size="sm"
            onClick={() => setUploadedFiles([])}
            className="w-full"
          >
            Upload Different File
          </Button>
        </div>
      ) : (
        <UploadDropzone
          endpoint="assignmentUploader"
          onClientUploadComplete={handleUploadComplete}
          onUploadError={(error: Error) => {
            alert(`Upload failed: ${error.message}`);
          }}
          input={{
            assignmentId,
            courseId,
            lessonId,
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
    </div>
  );
}