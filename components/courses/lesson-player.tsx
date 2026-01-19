// components/courses/lesson-player.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";

// Define props interface (this is required for TypeScript to recognize props)
interface LessonPlayerProps {
  videoUrl: string;
  title: string;
  posterUrl?: string;
  onTimeUpdate?: (time: number) => void;  // fixed: explicit number type (no implicit any)
  className?: string;
}

export default function LessonPlayer({
  videoUrl,
  title,
  posterUrl,
  onTimeUpdate,
  className = "",
}: LessonPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedData = () => setIsLoading(false);
    const handleError = () => {
      setIsLoading(false);
      setHasError(true);
    };
    const handleTimeUpdate = () => {
      if (onTimeUpdate) onTimeUpdate(video.currentTime);
    };

    video.addEventListener("loadeddata", handleLoadedData);
    video.addEventListener("error", handleError);
    video.addEventListener("timeupdate", handleTimeUpdate);

    return () => {
      video.removeEventListener("loadeddata", handleLoadedData);
      video.removeEventListener("error", handleError);
      video.removeEventListener("timeupdate", handleTimeUpdate);
    };
  }, [onTimeUpdate]);

  if (hasError) {
    return (
      <div className="w-full aspect-video bg-gray-900 flex items-center justify-center text-white">
        <div className="text-center p-6">
          <p className="text-lg mb-2">Failed to load video</p>
          <p className="text-sm opacity-70">Please check the URL or contact support</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full rounded-lg overflow-hidden bg-black ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-10">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      )}

      <video
        ref={videoRef}
        src={videoUrl}
        poster={posterUrl}
        controls
        playsInline
        className="w-full h-full object-contain"
        title={title}
        crossOrigin="anonymous"
      >
        <source src={videoUrl} type="video/mp4" />
        <track kind="captions" srcLang="en" label="English captions (if available)" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}