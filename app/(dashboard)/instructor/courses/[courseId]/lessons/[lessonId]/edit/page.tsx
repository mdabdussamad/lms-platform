// app/(dashboard)/instructor/courses/[id]/lessons/[lessonId]/edit/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { LessonVideoUpload } from "@/components/upload/LessonVideoUpload";
import { CourseMaterialUpload } from "@/components/upload/CourseMaterialUpload";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useAppDispatch } from "@/hooks/useAppSelector";
import { showSuccess, showError } from "@/features/ui/uiSlice";

interface LessonData {
  id: string;
  title: string;
  description: string;
  order: number;
  duration: number;
  videoUrl: string;
  materials: Array<{ id: string; name: string; url: string; type: string }>;
  isPublished: boolean;
}

export default function EditLessonPage({
  params,
}: {
  params: { courseId: string; lessonId: string };
}) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [lesson, setLesson] = useState<LessonData>({
    id: "",
    title: "",
    description: "",
    order: 0,
    duration: 0,
    videoUrl: "",
    materials: [],
    isPublished: false,
  });

  // Fetch lesson data
  useEffect(() => {
    const fetchLesson = async () => {
      try {
        const response = await fetch(`/api/courses/${params.courseId}/lessons/${params.lessonId}`);
        if (!response.ok) throw new Error("Failed to fetch lesson");
        const data = await response.json();
        setLesson(data);
      } catch (error) {
        dispatch(showError("Failed to load lesson data"));
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLesson();
  }, [params.courseId, params.lessonId, dispatch]);

  const handleVideoUpload = async (url: string) => {
    setLesson((prev) => ({ ...prev, videoUrl: url }));

    // Auto-save video URL
    try {
      await fetch(`/api/courses/${params.courseId}/lessons/${params.lessonId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ videoUrl: url }),
      });
    } catch (error) {
      console.error("Failed to save video URL:", error);
    }
  };

  const handleMaterialUpload = async (urls: string[], fileNames: string[]) => {
    const newMaterials = urls.map((url, index) => ({
      id: `material-${Date.now()}-${index}`,
      name: fileNames[index] || "Material",
      url,
      type: url.split(".").pop()?.toLowerCase() || "file",
    }));

    setLesson((prev) => ({
      ...prev,
      materials: [...prev.materials, ...newMaterials],
    }));

    // Save materials
    try {
      await fetch(`/api/courses/${params.courseId}/lessons/${params.lessonId}/materials`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ materials: newMaterials }),
      });
    } catch (error) {
      console.error("Failed to save materials:", error);
    }
  };

  const removeMaterial = async (materialId: string) => {
    setLesson((prev) => ({
      ...prev,
      materials: prev.materials.filter((m) => m.id !== materialId),
    }));

    // Delete from server
    try {
      await fetch(
        `/api/courses/${params.courseId}/lessons/${params.lessonId}/materials/${materialId}`,
        {
          method: "DELETE",
        },
      );
    } catch (error) {
      console.error("Failed to delete material:", error);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch(`/api/courses/${params.courseId}/lessons/${params.lessonId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: lesson.title,
          description: lesson.description,
          order: lesson.order,
        }),
      });

      if (!response.ok) throw new Error("Failed to save lesson");

      dispatch(showSuccess("Lesson saved successfully!"));
    } catch (error) {
      dispatch(showError("Failed to save lesson"));
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">Loading lesson...</div>
      </div>
    );
  }

  return (
    <div className="container max-w-6xl mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Edit Lesson</h1>
          <p className="text-gray-600 mt-2">Update lesson content and materials</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => router.push(`/instructor/courses/${params.courseId}`)}
          >
            Back to Course
          </Button>
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving ? "Saving..." : "Save Lesson"}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="content" className="space-y-6">
        <TabsList>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="video">Video</TabsTrigger>
          <TabsTrigger value="materials">Materials</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Content Tab */}
        <TabsContent value="content">
          <Card>
            <CardContent className="pt-6 space-y-6">
              <div>
                <Label htmlFor="title">Lesson Title</Label>
                <Input
                  id="title"
                  value={lesson.title}
                  onChange={(e) => setLesson((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter lesson title"
                />
              </div>

              <div>
                <Label htmlFor="description">Lesson Description</Label>
                <Textarea
                  id="description"
                  value={lesson.description}
                  onChange={(e) =>
                    setLesson((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Describe what students will learn in this lesson..."
                  rows={6}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="order">Lesson Order</Label>
                  <Input
                    id="order"
                    type="number"
                    value={lesson.order}
                    onChange={(e) =>
                      setLesson((prev) => ({
                        ...prev,
                        order: parseInt(e.target.value) || 0,
                      }))
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <Input
                    id="duration"
                    type="number"
                    value={lesson.duration}
                    onChange={(e) =>
                      setLesson((prev) => ({
                        ...prev,
                        duration: parseInt(e.target.value) || 0,
                      }))
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Video Tab */}
        <TabsContent value="video">
          <Card>
            <CardContent className="pt-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Lesson Video</h3>
                <p className="text-gray-600">
                  Upload the video for this lesson. Max file size: 100MB
                </p>
              </div>

              <LessonVideoUpload                
                onChange={handleVideoUpload}
                existingUrl={lesson.videoUrl}
              />

              {lesson.videoUrl && (
                <div className="mt-6">
                  <h4 className="font-medium mb-2">Video Preview</h4>
                  <div className="aspect-video bg-black rounded-lg overflow-hidden">
                    <video src={lesson.videoUrl} controls className="w-full h-full" />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Materials Tab */}
        <TabsContent value="materials">
          <Card>
            <CardContent className="pt-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Course Materials</h3>
                <p className="text-gray-600">
                  Upload PDFs, documents, or other materials for this lesson
                </p>
              </div>

              {/* Upload Component */}
              <div className="mb-8">
                <CourseMaterialUpload
                  courseId={params.courseId}
                  lessonId={params.lessonId}
                  onUploadComplete={(urls: string[]) => handleMaterialUpload(urls, [])}
                />
              </div>

              {/* Materials List */}
              {lesson.materials.length > 0 && (
                <div>
                  <h4 className="font-medium mb-4">Uploaded Materials</h4>
                  <div className="space-y-3">
                    {lesson.materials.map((material) => (
                      <div
                        key={material.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-2 rounded ${
                              material.type === "pdf"
                                ? "bg-red-100 text-red-600"
                                : material.type === "doc" || material.type === "docx"
                                  ? "bg-blue-100 text-blue-600"
                                  : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {material.type === "pdf"
                              ? "📄"
                              : material.type === "doc" || material.type === "docx"
                                ? "📝"
                                : "📎"}
                          </div>
                          <div>
                            <p className="font-medium">{material.name}</p>
                            <a
                              href={material.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-blue-500 hover:underline"
                            >
                              View file
                            </a>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeMaterial(material.id)}
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings">
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Publish Status</h4>
                  <p className="text-sm text-gray-600">
                    {lesson.isPublished
                      ? "This lesson is published and visible to students"
                      : "This lesson is in draft mode"}
                  </p>
                </div>
                <Button
                  variant={lesson.isPublished ? "destructive" : "default"}
                  onClick={() => {
                    setLesson((prev) => ({
                      ...prev,
                      isPublished: !prev.isPublished,
                    }));
                    // API call to update publish status
                  }}
                >
                  {lesson.isPublished ? "Unpublish" : "Publish"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
