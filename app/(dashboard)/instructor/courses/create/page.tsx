// // app/instructor/courses/create/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { CourseThumbnailUpload } from "@/components/upload/CourseThumbnailUpload";
import { CourseBannerUpload } from "@/components/upload/CourseBannerUpload";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { useAppDispatch } from "@/hooks/useAppSelector";
import { showSuccess, showError } from "@/features/ui/uiSlice";

export default function CreateCoursePage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: 0,
    category: "",
    level: "beginner" as "beginner" | "intermediate" | "advanced",
  });

  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [bannerUrl, setBannerUrl] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" ? parseFloat(value) || 0 : value,
    }));
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.category.trim()) newErrors.category = "Category is required";
    if (!formData.description.trim()) newErrors.description = "Description is required";
    if (!thumbnailUrl) newErrors.thumbnail = "Thumbnail is required";
    if (!bannerUrl) newErrors.banner = "Banner is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formData.title.trim(),
          description: formData.description.trim(),
          price: formData.price,
          category: formData.category.trim(),
          level: formData.level,
          thumbnailUrl,
          bannerUrl,
          status: "draft",
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to create course");
      }

      const course = await response.json();

      dispatch(showSuccess("Course created successfully!"));
      router.push(`/instructor/courses/${course.id}/edit`);
    } catch (error: any) {
      dispatch(showError(error.message || "Failed to create course. Please try again."));
      console.error("Course creation error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid =
    formData.title.trim() &&
    formData.category.trim() &&
    formData.description.trim() &&
    thumbnailUrl &&
    bannerUrl;

  return (
    <div className="container max-w-5xl mx-auto py-10 px-4">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">Create New Course</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Fill in the details below to start building your course
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        {/* Course Banner */}
        <Card className="overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900">
            <CardTitle className="text-2xl">Course Banner</CardTitle>
            <CardDescription className="text-base mt-2">
              Wide hero image that appears at the top of your course page
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-8">
            <div className="mb-6">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Recommended size: 1920×1080px • Max 4MB
              </p>
            </div>
            <CourseBannerUpload 
              onUploadComplete={setBannerUrl}
              existingUrl={bannerUrl}
            />
            {errors.banner && <p className="text-sm text-red-500 mt-3">{errors.banner}</p>}
          </CardContent>
        </Card>

        {/* Thumbnail & Basic Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Thumbnail & Basic Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Thumbnail */}
              <div>
                <Label className="text-lg font-semibold mb-4 block">
                  Course Thumbnail <span className="text-red-500">*</span>
                </Label>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                  Square image shown in course listings and search results
                  <br />
                  Recommended: 1280×720px • Max 4MB
                </p>
                <CourseThumbnailUpload
                  value={thumbnailUrl}           // ✅ NEW: Form-style prop
                  onChange={setThumbnailUrl}     // ✅ NEW: Form-style prop (also works as onUploadComplete)
                  existingUrl={thumbnailUrl}     // ✅ OLD: Backward compatible
                />
                {errors.thumbnail && (
                  <p className="text-sm text-red-500 mt-3">{errors.thumbnail}</p>
                )}
              </div>

              {/* Basic Fields */}
              <div className="space-y-6">
                <div>
                  <Label htmlFor="title">
                    Course Title <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g., Complete Web Development Bootcamp"
                    className="mt-2"
                  />
                  {errors.title && <p className="text-sm text-red-500 mt-1">{errors.title}</p>}
                </div>

                <div>
                  <Label htmlFor="category">
                    Category <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    placeholder="e.g., Web Development, Design, Business"
                    className="mt-2"
                  />
                  {errors.category && (
                    <p className="text-sm text-red-500 mt-1">{errors.category}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="price">Price (USD)</Label>
                  <Input
                    id="price"
                    name="price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="0.00 for free courses"
                    className="mt-2"
                  />
                  <p className="text-xs text-gray-500 mt-1">Enter 0 for free course</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Description */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">
              Course Description <span className="text-red-500">*</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Write a compelling description that explains what students will learn, why this course is valuable, and who it's for..."
              rows={8}
              className="resize-none"
            />
            {errors.description && (
              <p className="text-sm text-red-500 mt-2">{errors.description}</p>
            )}
          </CardContent>
        </Card>

        {/* Level Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Course Level</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              {(["beginner", "intermediate", "advanced"] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, level }))}
                  className={`
                    px-8 py-4 rounded-xl font-medium text-lg capitalize transition-all
                    ${
                      formData.level === level
                        ? "bg-blue-600 text-white shadow-lg scale-105"
                        : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                    }
                  `}
                >
                  {level === "beginner" && "👶 Beginner"}
                  {level === "intermediate" && "🛠️ Intermediate"}
                  {level === "advanced" && "🚀 Advanced"}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Submit */}
        <div className="flex justify-end gap-4 pt-8">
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
            disabled={isSubmitting || !isFormValid}
            className="min-w-48"
          >
            {isSubmitting ? "Creating Course..." : "Create Course"}
          </Button>
        </div>
      </form>
    </div>
  );
}
