// components/instructor/EditLessonForm.tsx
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
import { Loader2 } from "lucide-react";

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

interface EditLessonFormProps {
  params: { courseId: string; lessonId: string };
}

export default function EditLessonForm({ params }: EditLessonFormProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { toast } = useToast();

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
      toast({ title: "Video updated", description: "Video URL saved successfully." });
    } catch (error) {
      console.error("Failed to save video URL:", error);
      dispatch(showError("Failed to save video URL"));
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
      toast({ title: "Materials uploaded", description: "New materials added successfully." });
    } catch (error) {
      console.error("Failed to save materials:", error);
      dispatch(showError("Failed to save materials"));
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
        { method: "DELETE" },
      );
      toast({ title: "Material removed", description: "File deleted successfully." });
    } catch (error) {
      console.error("Failed to delete material:", error);
      dispatch(showError("Failed to delete material"));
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
          duration: lesson.duration,
        }),
      });

      if (!response.ok) throw new Error("Failed to save lesson");

      dispatch(showSuccess("Lesson saved successfully!"));
      toast({ title: "Success", description: "Lesson updated." });
    } catch (error) {
      dispatch(showError("Failed to save lesson"));
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-gray-600 dark:text-gray-400">Loading lesson editor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Edit Lesson</h1>
          <p className="text-muted-foreground mt-1">
            Update lesson content, video, materials, and settings
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => router.push(`/instructor/courses/${params.courseId}`)}
          >
            Back to Course
          </Button>
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Save Lesson"
            )}
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="content" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="video">Video</TabsTrigger>
          <TabsTrigger value="materials">Materials</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Content Tab */}
        <TabsContent value="content">
          <Card className="border-none shadow-lg">
            <CardContent className="pt-6 space-y-6">
              <div>
                <Label htmlFor="title">Lesson Title *</Label>
                <Input
                  id="title"
                  value={lesson.title}
                  onChange={(e) => setLesson((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter lesson title"
                  className="h-11"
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
                  className="resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                    min="1"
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
                    min="0"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Video Tab */}
        <TabsContent value="video">
          <Card className="border-none shadow-lg">
            <CardContent className="pt-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Lesson Video</h3>
                <p className="text-sm text-muted-foreground">
                  Upload or update the video for this lesson. Max file size: 100MB
                </p>
              </div>

              <LessonVideoUpload
                onChange={handleVideoUpload}
                existingUrl={lesson.videoUrl}
              />

              {lesson.videoUrl && (
                <div className="mt-8">
                  <h4 className="font-medium mb-3">Video Preview</h4>
                  <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-inner">
                    <video
                      src={lesson.videoUrl}
                      controls
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Materials Tab */}
        <TabsContent value="materials">
          <Card className="border-none shadow-lg">
            <CardContent className="pt-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Course Materials</h3>
                <p className="text-sm text-muted-foreground">
                  Upload PDFs, slides, documents, or other resources for this lesson
                </p>
              </div>

              <CourseMaterialUpload
                courseId={params.courseId}
                lessonId={params.lessonId}
                onUploadComplete={(urls, fileNames) => handleMaterialUpload(urls, fileNames)}
              />

              {lesson.materials.length > 0 && (
                <div className="mt-10">
                  <h4 className="font-medium mb-4">Uploaded Materials ({lesson.materials.length})</h4>
                  <div className="space-y-4">
                    {lesson.materials.map((material) => (
                      <div
                        key={material.id}
                        className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
                      >
                        <div className="flex items-center gap-4 flex-1">
                          <div
                            className={`p-3 rounded-lg ${
                              material.type === "pdf"
                                ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                                : material.type.includes("doc")
                                ? "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                                : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400"
                            }`}
                          >
                            {material.type === "pdf"
                              ? "📄"
                              : material.type.includes("doc")
                              ? "📝"
                              : "📎"}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium line-clamp-1">{material.name}</p>
                            <a
                              href={material.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-primary hover:underline"
                            >
                              View / Download
                            </a>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/50"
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
          <Card className="border-none shadow-lg">
            <CardContent className="pt-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-lg">Publish Status</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    {lesson.isPublished
                      ? "This lesson is published and visible to enrolled students"
                      : "This lesson is in draft mode (not visible to students)"}
                  </p>
                </div>
                <Button
                  variant={lesson.isPublished ? "destructive" : "default"}
                  size="lg"
                  onClick={() => {
                    setLesson((prev) => ({
                      ...prev,
                      isPublished: !prev.isPublished,
                    }));
                    // TODO: Call API to update publish status
                  }}
                >
                  {lesson.isPublished ? "Unpublish Lesson" : "Publish Lesson"}
                </Button>
              </div>

              <div className="border-t pt-6 mt-6">
                <h4 className="font-medium text-lg mb-4">Danger Zone</h4>
                <Button variant="destructive" size="sm">
                  Delete Lesson
                </Button>
                <p className="text-sm text-muted-foreground mt-2">
                  Deleting this lesson will remove it permanently. This action cannot be undone.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}