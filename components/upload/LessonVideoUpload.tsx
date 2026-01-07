"use client";

import { useState } from "react";
import { UploadButton } from "@/providers/UploadThingProvider";
import { Video, Upload, CheckCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface LessonVideoUploadProps {
  courseId: string;
  lessonId: string;
  onUploadComplete: (url: string, duration?: number) => void;
  existingUrl?: string;
}

export function LessonVideoUpload({
  courseId,
  lessonId,
  onUploadComplete,
  existingUrl,
}: LessonVideoUploadProps) {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState(existingUrl);

  const handleUploadComplete = (res: any) => {
    setIsUploading(false);
    setUploadProgress(100);
    
    const url = res[0]?.url;
    if (url) {
      setUploadedUrl(url);
      onUploadComplete(url);
      
      // Reset progress after 2 seconds
      setTimeout(() => setUploadProgress(0), 2000);
    }
  };

  return (
    <div className="space-y-4">
      {uploadedUrl ? (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-green-600">
            <CheckCircle className="h-5 w-5" />
            <span className="font-medium">Video uploaded successfully!</span>
          </div>
          <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
            <video
              src={uploadedUrl}
              controls
              className="w-full h-full"
            />
          </div>
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="text-xs">
              Ready to publish
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setUploadedUrl(undefined)}
            >
              Replace Video
            </Button>
          </div>
        </div>
      ) : (
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8">
          <div className="text-center space-y-4">
            <Video className="mx-auto h-12 w-12 text-gray-400" />
            <div>
              <h3 className="text-lg font-medium">Upload Lesson Video</h3>
              <p className="text-sm text-gray-500 mt-1">
                MP4, WebM, or MOV • Max 100MB
              </p>
            </div>

            {isUploading ? (
              <div className="space-y-2">
                <Progress value={uploadProgress} />
                <p className="text-sm text-gray-500">
                  Uploading... {uploadProgress}%
                </p>
              </div>
            ) : (
              <UploadButton
                endpoint="lessonVideoUploader"
                onClientUploadComplete={handleUploadComplete}
                onUploadProgress={(progress) => {
                  setIsUploading(true);
                  setUploadProgress(progress);
                }}
                onUploadError={(error: Error) => {
                  setIsUploading(false);
                  alert(`Upload failed: ${error.message}`);
                }}
                input={{
                  metadata: {
                    courseId,
                    lessonId,
                  },
                }}
                appearance={{
                  button:
                    "ut-ready:bg-blue-600 ut-uploading:cursor-not-allowed bg-blue-500 text-white px-6 py-2 rounded-md",
                  container: "w-max flex-col rounded-md",
                  allowedContent: "text-xs text-gray-500 mt-2",
                }}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}