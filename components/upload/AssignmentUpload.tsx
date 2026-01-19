// components/upload/AssignmentUpload.tsx
"use client";

import { useState } from "react";
import { UploadDropzone } from "@/lib/uploadthing-components";
import { FileText, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AssignmentUploadProps {
  assignmentId: string;
  courseId: string;
  lessonId: string;  
  onUploadComplete: (url: string, fileName: string) => void;
}

export function AssignmentUpload({
  assignmentId,
  courseId,
  lessonId,
  onUploadComplete,
}: AssignmentUploadProps) {
  const [files, setFiles] = useState<Array<{ url: string; name: string }>>([]);

  const handleComplete = (res: any[]) => {
    const uploaded = res.map((f) => ({ url: f.url, name: f.name }));
    setFiles(uploaded);
    if (uploaded[0]) onUploadComplete(uploaded[0].url, uploaded[0].name);
  };

  const handleRemove = () => {
    setFiles([]);
    onUploadComplete("", "");
  };

  return (
    <div className="space-y-6">
      {files.length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-green-600 font-medium">
            <Check className="h-5 w-5" />
            Submission uploaded
          </div>
          {files.map((file) => (
            <div
              key={file.url}
              className="flex items-center justify-between p-4 bg-muted rounded-lg"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-6 w-6 text-blue-500" />
                <div>
                  <p className="font-medium">{file.name}</p>
                  <a
                    href={file.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:underline"
                  >
                    View file
                  </a>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={handleRemove}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <Button variant="outline" onClick={handleRemove} className="w-full">
            Upload different file
          </Button>
        </div>
      ) : (
        <UploadDropzone
          endpoint="assignmentUploader"
          onClientUploadComplete={handleComplete}
          onUploadError={(err) => alert(err.message)}
         // input={{ metadata: { assignmentId, courseId, lessonId } }} as any
          appearance={{
            button: "bg-blue-600 hover:bg-blue-700 text-white",
            container: "border-2 border-dashed rounded-xl p-10",
            allowedContent: "text-sm text-gray-500",
          }}
        />
      )}
    </div>
  );
}
