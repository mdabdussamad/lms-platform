// app/(dashboard)/instructor/courses/[courseId]/lessons/create/page.tsx
"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { UploadDropzone } from "@/lib/uploadthing-components";
import { CourseMaterialUpload } from "@/components/upload/CourseMaterialUpload";

import { useAppDispatch } from "@/hooks/useAppSelector";
import { showSuccess, showError } from "@/features/ui/uiSlice";

export default function CreateLessonPage() {
  const router = useRouter();
  const { courseId } = useParams() as { courseId: string };
  const dispatch = useAppDispatch();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [materialUrls, setMaterialUrls] = useState<string[]>([]);
  const [materialNames, setMaterialNames] = useState<string[]>([]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    order: 1,
    isFree: false,
    published: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "order" ? parseInt(value) || 1 : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      dispatch(showError("Lesson title is required"));
      return;
    }

    if (!videoUrl) {
      dispatch(showError("Please upload a video for this lesson"));
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`/api/courses/${courseId}/lessons`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formData.title.trim(),
          description: formData.description.trim(),
          order: formData.order,
          videoUrl,
          materialUrls,
          materialNames,
          isFree: formData.isFree,
          published: formData.published,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to create lesson");
      }

      dispatch(showSuccess("Lesson created successfully!"));
      router.push(`/instructor/courses/${courseId}/lessons`);
    } catch (error: any) {
      dispatch(showError(error.message || "Failed to create lesson"));
      console.error("Lesson creation error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container max-w-5xl mx-auto py-10 px-4">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">Create New Lesson</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Add a new lesson to your course with video and supporting materials
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-12">
        {/* Lesson Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Lesson Details</CardTitle>
            <CardDescription>
              Enter the title, description, and settings for this lesson
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g., Introduction to React Hooks"
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="What will students learn in this lesson?"
                rows={6}
                className="mt-2"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="order">Order</Label>
                <Input
                  id="order"
                  name="order"
                  type="number"
                  min="1"
                  value={formData.order}
                  onChange={handleInputChange}
                  className="mt-2"
                />
              </div>

              <div className="flex items-center space-x-3 mt-6">
                <Switch
                  checked={formData.isFree}
                  onCheckedChange={(checked) =>
                    setFormData((prev) => ({ ...prev, isFree: checked }))
                  }
                />
                <Label className="cursor-pointer font-medium">Free preview lesson</Label>
              </div>

              <div className="flex items-center space-x-3 mt-6">
                <Switch
                  checked={formData.published}
                  onCheckedChange={(checked) =>
                    setFormData((prev) => ({ ...prev, published: checked }))
                  }
                />
                <Label className="cursor-pointer font-medium">Publish immediately</Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Video Upload */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Lesson Video *</CardTitle>
            <CardDescription>Upload the main video content for this lesson</CardDescription>
          </CardHeader>
          <CardContent>
            {videoUrl ? (
              <div className="space-y-6">
                <video
                  src={videoUrl}
                  controls
                  className="w-full rounded-xl shadow-lg border"
                  preload="metadata"
                >
                  Your browser does not support the video tag.
                </video>
                <div className="flex items-center justify-between">
                  <p className="text-green-600 font-medium">Video uploaded successfully</p>
                  <Button type="button" variant="outline" onClick={() => setVideoUrl("")}>
                    Replace Video
                  </Button>
                </div>
              </div>
            ) : (
              <UploadDropzone
                endpoint="lessonVideoUploader"
                onClientUploadComplete={(res) => {
                  const url = res?.[0]?.ufsUrl;
                  if (url) {
                    setVideoUrl(url);
                    dispatch(showSuccess("Video uploaded successfully"));
                  }
                }}
                onUploadError={(err) => {
                  dispatch(showError(err.message || "Video upload failed"));
                }}
                appearance={{
                  button:
                    "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 py-5 rounded-xl text-lg shadow-lg transition-all",
                  container:
                    "border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl p-16 text-center hover:border-blue-400 transition-colors",
                  label: "text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",
                  allowedContent: "text-sm text-gray-500 mt-4",
                  uploadIcon: "w-20 h-20 text-gray-400 mb-6",
                }}
              />
            )}
          </CardContent>
        </Card>

        {/* Materials Upload */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Additional Materials (Optional)</CardTitle>
            <CardDescription>
              Upload PDFs, slides, code samples, or other supporting files
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CourseMaterialUpload
              courseId={courseId}
              lessonId="" // Will be filled server-side after lesson creation
              onUploadComplete={(urls, names) => {
                setMaterialUrls(urls);
                setMaterialNames(names);
              }}
              maxFiles={10}
            />
          </CardContent>
        </Card>

        {/* Submit */}
        <div className="flex justify-end gap-6 pt-8">
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => router.back()}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting || !formData.title || !videoUrl}
            className="min-w-64"
          >
            {isSubmitting ? "Creating Lesson..." : "Create Lesson"}
          </Button>
        </div>
      </form>
    </div>
  );
}
