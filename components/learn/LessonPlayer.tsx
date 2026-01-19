// components/learn/LessonPlayer.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import ReactPlayer from "react-player";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { ChevronLeft, ChevronRight, CheckCircle2, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface Props {
  lesson: any; // Now has lesson.quizzes with questions
  courseId: string;
  userId: string;
  enrollment: any;
  nextLesson?: any;
  prevLesson?: any;
}

export function LessonPlayer({
  lesson,
  courseId,
  userId,
  enrollment,
  nextLesson,
  prevLesson,
}: Props) {
  const playerRef = useRef<ReactPlayer>(null);
  const [playedSeconds, setPlayedSeconds] = useState(0);
  const [isCompleted, setIsCompleted] = useState(enrollment.completedLessons.includes(lesson.id));

  // Auto-save watched time every 15s
  useEffect(() => {
    const interval = setInterval(async () => {
      if (playedSeconds > 10) {
        try {
          await fetch("/api/enrollments/progress", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              courseId,
              lessonId: lesson.id,
              watchedTime: Math.floor(playedSeconds),
              userId,
            }),
          });
        } catch {}
      }
    }, 15000);

    return () => clearInterval(interval);
  }, [playedSeconds, courseId, lesson.id, userId]);

  const markComplete = async () => {
    try {
      const res = await fetch("/api/enrollments/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseId,
          lessonId: lesson.id,
          completed: true,
          userId,
        }),
      });

      if (res.ok) {
        setIsCompleted(true);
        toast.success("Lesson marked as complete!");

        // Check if course is now 100% complete
        const newProgress = enrollment.progress + (100 / enrollment.course.lessons.length);
        if (newProgress >= 99.9) {
          const certRes = await fetch("/api/certificate/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ courseId }),
          });

          if (certRes.ok) {
            const { url } = await certRes.json();
            toast.success("Course completed! Certificate ready", {
              action: {
                label: "Download Now",
                onClick: () => window.open(url, "_blank"),
              },
            });
          } else {
            toast.error("Failed to generate certificate");
          }
        }
      } else {
        toast.error("Failed to mark complete");
      }
    } catch {
      toast.error("Network error");
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-8">
      {/* Video Player */}
      <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-2xl">
        <ReactPlayer
          ref={playerRef}
          url={lesson.videoUrl}
          width="100%"
          height="100%"
          controls
          light={true}
          onProgress={(state) => setPlayedSeconds(state.playedSeconds)}
          config={{
            file: {
              attributes: {
                controlsList: "nodownload",
              },
            },
          }}
          pip={false}
          stopOnUnmount={true}
        />
      </div>

      {/* Title & Navigation */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl md:text-3xl font-bold">{lesson.title}</h1>

        <div className="flex gap-3 w-full sm:w-auto">
          <Button
            variant="outline"
            disabled={!prevLesson}
            onClick={() => prevLesson && (window.location.href = `/learn/${courseId}?lesson=${prevLesson.id}`)}
          >
            <ChevronLeft className="mr-2 h-4 w-4" /> Previous
          </Button>

          <Button
            disabled={!nextLesson}
            onClick={() => nextLesson && (window.location.href = `/learn/${courseId}?lesson=${nextLesson.id}`)}
          >
            Next <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Description */}
      {lesson.description && (
        <div className="prose dark:prose-invert max-w-none">
          {lesson.description}
        </div>
      )}

      {/* Mark Complete */}
      <div className="flex items-center gap-4 p-4 bg-card rounded-lg border">
        <Checkbox
          id="complete"
          checked={isCompleted}
          onCheckedChange={markComplete}
          disabled={isCompleted}
        />
        <label htmlFor="complete" className="text-lg font-medium cursor-pointer select-none">
          {isCompleted ? (
            <span className="flex items-center gap-2 text-green-600">
              <CheckCircle2 className="h-5 w-5" /> Lesson Completed
            </span>
          ) : (
            "Mark as Complete"
          )}
        </label>
      </div>

      {/* Quiz Section */}
      {lesson.quizzes?.length > 0 && (
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-xl">Lesson Quiz</CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            {lesson.quizzes.map((quiz: any) => (
              <div key={quiz.id} className="space-y-6">
                {quiz.title && <h4 className="font-semibold text-lg">{quiz.title}</h4>}

                {quiz.questions.map((q: any, idx: number) => (
                  <div key={q.id} className="space-y-3">
                    <p className="font-medium">
                      {idx + 1}. {q.questionText}
                    </p>

                    <RadioGroup disabled={isCompleted}>
                      {q.options.map((opt: string, optIdx: number) => (
                        <div key={optIdx} className="flex items-center space-x-2">
                          <RadioGroupItem
                            value={optIdx.toString()}
                            id={`q${q.id}-opt${optIdx}`}
                          />
                          <Label htmlFor={`q${q.id}-opt${optIdx}`}>
                            {opt}
                            {q.correctIndex === optIdx && isCompleted && (
                              <CheckCircle2 className="inline ml-2 h-4 w-4 text-green-600" />
                            )}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>

                    {isCompleted && (
                      <p className="text-sm text-muted-foreground">
                        Correct answer: {q.options[q.correctIndex]}
                        {q.explanation && ` - ${q.explanation}`}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}