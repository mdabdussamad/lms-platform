"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CourseThumbnailUpload } from "@/components/upload/CourseThumbnailUpload";
import { CourseBannerUpload } from "@/components/upload/CourseBannerUpload";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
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
    level: "beginner",
  });
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [bannerUrl, setBannerUrl] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === "price" ? parseFloat(value) || 0 : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          thumbnailUrl,
          bannerUrl,
          status: "draft",
        }),
      });

      if (!response.ok) throw new Error("Failed to create course");

      const course = await response.json();
      
      dispatch(showSuccess("Course created successfully!"));
      router.push(`/instructor/courses/${course.id}/edit`);
      
    } catch (error) {
      dispatch(showError("Failed to create course. Please try again."));
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container max-w-4xl mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Create New Course</h1>
        <p className="text-gray-600 mt-2">
          Fill in the details below to create your course
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Banner Section */}
        <Card>
          <CardContent className="pt-6">
            <Label className="text-lg font-semibold mb-4 block">
              Course Banner
            </Label>
            <p className="text-sm text-gray-500 mb-4">
              Upload a banner image that represents your course (Recommended: 1920x1080px)
            </p>
            <CourseBannerUpload
              onUploadComplete={setBannerUrl}
              existingUrl={bannerUrl}
            />
            {bannerUrl && (
              <div className="mt-4">
                <img
                  src={bannerUrl}
                  alt="Course banner preview"
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Thumbnail & Basic Info */}
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Thumbnail Upload */}
              <div>
                <Label className="font-medium mb-4 block">
                  Course Thumbnail
                </Label>
                <p className="text-sm text-gray-500 mb-4">
                  This will be displayed on course cards (Recommended: 1280x720px)
                </p>
                <CourseThumbnailUpload
                  onUploadComplete={setThumbnailUrl}
                  existingUrl={thumbnailUrl}
                />
              </div>

              {/* Basic Information */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Course Title *</Label>
                  <Input
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g., Complete Web Development Bootcamp"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="category">Category *</Label>
                  <Input
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    placeholder="e.g., Web Development, Data Science"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="price">Price ($)</Label>
                  <Input
                    id="price"
                    name="price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="0.00"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Description */}
        <Card>
          <CardContent className="pt-6">
            <Label htmlFor="description" className="font-medium mb-4 block">
              Course Description *
            </Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe what students will learn in this course..."
              rows={6}
              required
            />
          </CardContent>
        </Card>

        {/* Level Selection */}
        <Card>
          <CardContent className="pt-6">
            <Label className="font-medium mb-4 block">Course Level</Label>
            <div className="flex gap-4">
              {["beginner", "intermediate", "advanced"].map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, level }))}
                  className={`px-4 py-2 rounded-md capitalize ${
                    formData.level === level
                      ? "bg-blue-500 text-white"
                      : "bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Submit Buttons */}
        <div className="flex justify-end gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting || !thumbnailUrl || !formData.title}
          >
            {isSubmitting ? "Creating..." : "Create Course"}
          </Button>
        </div>
      </form>
    </div>
  );
}