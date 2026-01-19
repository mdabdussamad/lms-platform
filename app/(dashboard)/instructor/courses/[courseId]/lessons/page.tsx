// app/instructor/courses/[courseId]/lessons/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

import { useAppDispatch } from "@/hooks/useAppSelector";
import { showSuccess, showError } from "@/features/ui/uiSlice";

import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

interface Lesson {
  id: string;
  title: string;
  description: string;
  order: number;
  published: boolean;
  isFree: boolean;
  videoUrl: string;
}

export default function LessonsPage() {
  const { courseId } = useParams() as { courseId: string };
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchLessons();
  }, [courseId]);

  const fetchLessons = async () => {
    try {
      const res = await fetch(`/api/courses/${courseId}/lessons`);
      if (!res.ok) throw new Error("Failed to fetch lessons");
      const data = await res.json();
      setLessons(data);
    } catch (error) {
      dispatch(showError("Failed to load lessons"));
    } finally {
      setIsLoading(false);
    }
  };

  const handleDragEnd = async (result: any) => {
    if (!result.destination) return;

    const items = Array.from(lessons);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setLessons(items);

    // Update order on server
    try {
      await fetch(`/api/courses/${courseId}/lessons/reorder`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lessons: items.map((lesson, index) => ({
            id: lesson.id,
            order: index + 1,
          })),
        }),
      });
    } catch (error) {
      dispatch(showError("Failed to reorder lessons"));
      fetchLessons(); // revert on error
    }
  };

  const togglePublished = async (lessonId: string, published: boolean) => {
    try {
      await fetch(`/api/courses/${courseId}/lessons/${lessonId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published }),
      });
      setLessons(lessons.map((l) => (l.id === lessonId ? { ...l, published } : l)));
      dispatch(showSuccess("Lesson updated"));
    } catch (error) {
      dispatch(showError("Failed to update lesson"));
    }
  };

  if (isLoading) {
    return <div className="container py-10">Loading lessons...</div>;
  }

  return (
    <div className="container max-w-5xl mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Course Lessons</h1>
          <p className="text-gray-600 mt-2">Manage and reorder your lessons</p>
        </div>
        <Button onClick={() => router.push(`/instructor/courses/${courseId}/lessons/create`)}>
          Add New Lesson
        </Button>
      </div>

      {lessons.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-gray-500 mb-6">No lessons yet</p>
            <Button onClick={() => router.push(`/instructor/courses/${courseId}/lessons/create`)}>
              Create Your First Lesson
            </Button>
          </CardContent>
        </Card>
      ) : (
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="lessons">
            {(provided) => (
              <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-4">
                {lessons.map((lesson, index) => (
                  <Draggable key={lesson.id} draggableId={lesson.id} index={index}>
                    {(provided, snapshot) => (
                      <Card
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className={snapshot.isDragging ? "opacity-70" : ""}
                      >
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="text-2xl font-bold text-gray-400">#{index + 1}</div>
                              <div>
                                <CardTitle>{lesson.title}</CardTitle>
                                <CardDescription className="mt-1">
                                  {lesson.description || "No description"}
                                </CardDescription>
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              {lesson.isFree && <Badge variant="secondary">Free Preview</Badge>}
                              <div className="flex items-center gap-2">
                                <Switch
                                  checked={lesson.published}
                                  onCheckedChange={(checked) => togglePublished(lesson.id, checked)}
                                />
                                <span className="text-sm">
                                  {lesson.published ? "Published" : "Draft"}
                                </span>
                              </div>
                            </div>
                          </div>
                        </CardHeader>
                      </Card>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      )}
    </div>
  );
}
