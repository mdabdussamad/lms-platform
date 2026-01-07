// components/courses/lesson-player.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Play, Pause, Maximize, CheckCircle, Clock, FileText } from "lucide-react";
import Link from "next/link";

interface LessonPlayerProps {
  courseId: string;
  lesson: {
    id: string;
    title: string;
    description?: string;
    videoUrl: string;
    duration: number;
    content?: string;
    assignment?: boolean; // Optional: flag if lesson has assignment
  };
  enrollment?: {
    id: string;
    progress: number;
    completedLessons: string[];
  };
  onComplete?: () => void;
}

export default function LessonPlayer({
  courseId,
  lesson,
  enrollment,
  onComplete,
}: LessonPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [watchedTime, setWatchedTime] = useState(0);

  // Check if lesson is already completed
  useEffect(() => {
    if (enrollment?.completedLessons?.includes(lesson.id)) {
      setIsCompleted(true);
    }
  }, [enrollment, lesson.id]);

  // Track watched time and auto-complete at 90%
  useEffect(() => {
    const interval = setInterval(() => {
      if (isPlaying && videoRef.current) {
        const newWatchedTime = Math.floor(videoRef.current.currentTime);
        setWatchedTime(newWatchedTime);

        if (duration > 0 && newWatchedTime >= duration * 0.9 && !isCompleted) {
          handleComplete();
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, duration, isCompleted]);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (time: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleComplete = async () => {
    if (!isCompleted) {
      setIsCompleted(true);

      try {
        await fetch(`/api/courses/${courseId}/lessons/${lesson.id}/progress`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            completed: true,
            watchedTime: Math.floor(watchedTime),
          }),
        });

        if (onComplete) {
          onComplete();
        }
      } catch (error) {
        console.error("Failed to update progress:", error);
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="space-y-8">
      {/* Video Player */}
      <div className="relative bg-black rounded-lg overflow-hidden">
        <video
          ref={videoRef}
          src={lesson.videoUrl}
          className="w-full aspect-video"
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={handleComplete}
          controls
        />

        {/* Custom Controls Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent p-4">
          <div className="flex items-center justify-between">
            <Button
              size="icon"
              variant="ghost"
              className="text-white hover:bg-white/20"
              onClick={handlePlayPause}
            >
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </Button>

            <div className="flex-1 mx-4">
              <Progress
                value={progressPercentage}
                className="h-2 bg-white/30"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const percent = (e.clientX - rect.left) / rect.width;
                  handleSeek(percent * duration);
                }}
              />
            </div>

            <div className="text-white text-sm">
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>

            <Button
              size="icon"
              variant="ghost"
              className="text-white hover:bg-white/20 ml-2"
              onClick={() => videoRef.current?.requestFullscreen()}
            >
              <Maximize className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Lesson Info and Actions */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center space-x-6 text-sm text-gray-600">
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              {lesson.duration} minutes
            </div>
            {isCompleted && (
              <div className="flex items-center text-green-600">
                <CheckCircle className="h-4 w-4 mr-1" />
                Completed
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* Assignment Submission Link */}
            <Link href={`/learn/${courseId}/lessons/${lesson.id}/assignment`}>
              <Button variant="outline">
                <FileText className="h-4 w-4 mr-2" />
                Submit Assignment
              </Button>
            </Link>

            {/* Mark Complete Button */}
            <Button onClick={handleComplete} disabled={isCompleted}>
              <CheckCircle className="h-4 w-4 mr-2" />
              {isCompleted ? "Completed" : "Mark as Complete"}
            </Button>
          </div>
        </div>

        {/* Lesson Description */}
        {lesson.description && (
          <div className="prose max-w-none">
            <h3 className="text-lg font-semibold mb-2">About this lesson</h3>
            <p className="text-gray-700 leading-relaxed">{lesson.description}</p>
          </div>
        )}

        {/* Lesson Content (Rich Text) */}
        {lesson.content && (
          <div className="prose max-w-none">
            <h3 className="text-lg font-semibold mb-2">Lesson Content</h3>
            <div
              className="text-gray-700 prose prose-sm"
              dangerouslySetInnerHTML={{ __html: lesson.content }}
            />
          </div>
        )}
      </div>
    </div>
  );
}