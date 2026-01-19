// components/courses/instructor/CurriculumStep.tsx
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { GripVertical, Plus, Trash2, Edit2, Save, X } from "lucide-react";
import { toast } from "sonner";
import { LessonVideoUpload } from "@/components/upload/LessonVideoUpload";

interface Lesson {
  id?: string;
  title: string;
  description?: string;
  videoUrl?: string;
  order: number;
}

export default function CurriculumStep({ courseId }: { courseId: string | null }) {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<Lesson>>({});

  useEffect(() => {
    if (courseId) fetchLessons();
  }, [courseId]);

  const fetchLessons = async () => {
    try {
      const res = await fetch(`/api/courses/${courseId}/lessons`);
      const data = await res.json();
      setLessons(data || []);
    } catch {
      toast.error("Failed to load lessons");
    }
  };

  const addLesson = async () => {
    if (!courseId) {
      toast.error("Please save basic info first");
      return;
    }

    try {
      const res = await fetch(`/api/courses/${courseId}/lessons`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "New Lesson",
          order: lessons.length + 1,
        }),
      });

      if (res.ok) {
        const newLesson = await res.json();
        setLessons([...lessons, newLesson]);
        toast.success("Lesson added");
      }
    } catch {
      toast.error("Failed to add lesson");
    }
  };

  const updateLesson = async (id: string) => {
    try {
      const res = await fetch(`/api/courses/${courseId}/lessons/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editData),
      });

      if (res.ok) {
        const updated = await res.json();
        setLessons(lessons.map((l) => (l.id === id ? updated : l)));
        setEditingId(null);
        toast.success("Lesson updated");
      }
    } catch {
      toast.error("Failed to update");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Course Curriculum</h3>
        <Button onClick={addLesson} disabled={!courseId}>
          <Plus className="mr-2 h-4 w-4" />
          Add Lesson
        </Button>
      </div>

      {!courseId && (
        <div className="text-center py-12 text-muted-foreground">
          Save basic information first to add lessons
        </div>
      )}

      {lessons.length === 0 && courseId && (
        <div className="text-center py-12 text-muted-foreground">
          No lessons yet. Click "Add Lesson" to start.
        </div>
      )}

      <div className="space-y-4">
        {lessons.map((lesson) => (
          <div
            key={lesson.id}
            className="border rounded-lg p-4 bg-card hover:bg-accent/30 transition-colors"
          >
            {editingId === lesson.id ? (
              <div className="space-y-4">
                <Input
                  value={editData.title}
                  onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                  placeholder="Lesson title"
                />

                <Textarea
                  value={editData.description || ""}
                  onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                  placeholder="Lesson description (optional)"
                  rows={3}
                />

                <LessonVideoUpload
                  value={editData.videoUrl || ""}
  onChange={(url) => setEditData({ ...editData, videoUrl: url })}
                />

                <div className="flex gap-2">
                  <Button size="sm" onClick={() => updateLesson(lesson.id!)}>
                    <Save className="mr-2 h-4 w-4" />
                    Save
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setEditingId(null)}>
                    <X className="mr-2 h-4 w-4" />
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                  <div>
                    <p className="font-medium">{lesson.title}</p>
                    {lesson.videoUrl && <Badge variant="outline" className="mt-1">Video</Badge>}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => {
                      setEditingId(lesson.id!);
                      setEditData(lesson);
                    }}
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="ghost" className="text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}