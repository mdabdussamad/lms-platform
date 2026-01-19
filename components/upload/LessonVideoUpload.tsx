// components/upload/LessonVideoUpload.tsx
"use client";

import { useState } from "react";
import { UploadDropzone } from "@/lib/uploadthing-components";
import { Video, CheckCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";

interface LessonVideoUploadProps {
  value?: string;                           // ✅ Single URL string
  onChange?: (url: string) => void;         // ✅ Single URL callback
  existingUrl?: string;
}

export function LessonVideoUpload({ onChange, existingUrl }: LessonVideoUploadProps) {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState(existingUrl || "");

  const params = useParams();
  const courseId = params?.courseId as string;
  const lessonId = params?.lessonId as string;

  const handleUploadComplete = (res: any[]) => {
    setIsUploading(false);
    const url = res?.[0]?.url;
    if (url) {
      setUploadedUrl(url);
      handleUploadComplete(url);
      setUploadProgress(100);
      setTimeout(() => setUploadProgress(0), 2000);
    }
  };

  const handleReplace = () => {
    setUploadedUrl("");
    setUploadProgress(0);
  };

  return (
    <div className="space-y-6">
      {uploadedUrl ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-green-600 font-medium">
            <CheckCircle className="h-5 w-5" />
            Video uploaded successfully
          </div>
          <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-lg">
            <video src={uploadedUrl} controls className="w-full h-full">
              Your browser does not support the video tag.
            </video>
          </div>
          <Button variant="outline" onClick={handleReplace} className="w-full">
            Replace Video
          </Button>
        </div>
      ) : (
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-12 text-center hover:border-blue-400 transition-colors">
          <Video className="mx-auto h-16 w-16 text-gray-400 mb-6" />
          <h3 className="text-xl font-semibold mb-3">Upload Lesson Video</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-8">
            MP4 recommended • Max 64MB
          </p>

          {isUploading && (
            <div className="space-y-3 mb-6">
              <Progress value={uploadProgress} className="w-72 mx-auto" />
              <p className="text-sm text-gray-600">Uploading... {uploadProgress}%</p>
            </div>
          )}

          <UploadDropzone
            endpoint="lessonVideoUploader"
            onClientUploadComplete={handleUploadComplete}
            onUploadProgress={(p) => {
              setIsUploading(true);
              setUploadProgress(p);
            }}
            onUploadError={(err) => {
              setIsUploading(false);
              alert(`Upload failed: ${err.message}`);
            }}
            appearance={{
              button:
                "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 py-4 rounded-xl text-lg shadow-lg transition-all",
              container: "flex flex-col items-center",
              allowedContent: "text-sm text-gray-500 mt-4",
              label: "text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",
              uploadIcon: "w-20 h-20 text-gray-400 mb-6",
            }}
          />
        </div>
      )}
    </div>
  );
}
