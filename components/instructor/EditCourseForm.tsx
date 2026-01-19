// components/instructor/EditCourseForm.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  Upload,
  Save,
  X,
  ChevronUp,
  ChevronDown,
  BarChart3,
  Loader2,
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import Link from "next/link";

// Define props interface → this fixes the type error
interface EditCourseFormProps {
  courseId: string;
}

export default function EditCourseForm({ courseId }: EditCourseFormProps) {
  const router = useRouter();

  const [course, setCourse] = useState<any>(null);
  const [lessons, setLessons] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [showLessonDialog, setShowLessonDialog] = useState(false);
  const [editingLesson, setEditingLesson] = useState<any>(null);

  // Fetch course + lessons on mount
  useEffect(() => {
    if (courseId) {
      fetchCourseAndLessons();
    }
  }, [courseId]);

  const fetchCourseAndLessons = async () => {
    setIsLoading(true);
    setFetchError(null);

    try {
      const response = await fetch(`/api/courses/${courseId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // if using cookies/session
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP ${response.status}`);
      }

      const data = await response.json();
      setCourse(data.course);
      setLessons(data.course.lessons || []);
    } catch (error: any) {
      console.error("Fetch error:", error);
      setFetchError(error.message || "Failed to load course data");
      toast.error("Could not load course. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Update single course field (optimistic + API)
  const handleCourseUpdate = async (field: string, value: any) => {
    // Optimistic update
    setCourse((prev: any) => ({ ...prev, [field]: value }));

    try {
      const response = await fetch(`/api/courses/${courseId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: value }),
      });

      if (!response.ok) {
        throw new Error("Failed to update");
      }

      toast.success(`${field} updated`);
    } catch (error) {
      toast.error(`Failed to update ${field}`);
      // Rollback on error (optional)
      fetchCourseAndLessons(); // refetch to restore correct state
    }
  };

  // Full course save
  const handleSaveCourse = async () => {
    setIsSaving(true);
    try {
      const response = await fetch(`/api/courses/${courseId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(course),
      });

      if (!response.ok) {
        throw new Error("Failed to save course");
      }

      toast.success("Course saved successfully");
    } catch (error) {
      toast.error("Failed to save course");
    } finally {
      setIsSaving(false);
    }
  };

  // Lesson CRUD
  const handleLessonSave = async (lessonData: any) => {
    const url = lessonData.id
      ? `/api/courses/${courseId}/lessons/${lessonData.id}`
      : `/api/courses/${courseId}/lessons`;

    const method = lessonData.id ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lessonData),
      });

      if (!response.ok) {
        throw new Error("Failed to save lesson");
      }

      const savedLesson = await response.json();

      if (lessonData.id) {
        setLessons(lessons.map((l) => (l.id === savedLesson.id ? savedLesson : l)));
      } else {
        setLessons([...lessons, savedLesson]);
      }

      setShowLessonDialog(false);
      setEditingLesson(null);
      toast.success("Lesson saved");
    } catch (error) {
      toast.error("Failed to save lesson");
    }
  };

  const handleLessonDelete = async (lessonId: string) => {
    if (!confirm("Are you sure you want to delete this lesson?")) return;

    try {
      const response = await fetch(`/api/courses/${courseId}/lessons/${lessonId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete lesson");
      }

      setLessons(lessons.filter((l) => l.id !== lessonId));
      toast.success("Lesson deleted");
    } catch (error) {
      toast.error("Failed to delete lesson");
    }
  };

  const moveLesson = async (index: number, direction: "up" | "down") => {
    if (
      (direction === "up" && index === 0) ||
      (direction === "down" && index === lessons.length - 1)
    ) {
      return;
    }

    const newIndex = direction === "up" ? index - 1 : index + 1;
    const updatedLessons = [...lessons];
    [updatedLessons[index], updatedLessons[newIndex]] = [
      updatedLessons[newIndex],
      updatedLessons[index],
    ];
    setLessons(updatedLessons);

    try {
      await fetch(`/api/courses/${courseId}/lessons/reorder`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lessons: updatedLessons.map((l, i) => ({ id: l.id, order: i + 1 })),
        }),
      });
    } catch (error) {
      console.error("Reorder failed:", error);
      toast.error("Failed to reorder lessons");
      // Rollback on error
      fetchCourseAndLessons();
    }
  };

  const handleCourseDelete = async () => {
    if (!confirm("Are you sure? This cannot be undone.")) return;

    try {
      const response = await fetch(`/api/courses/${courseId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete course");
      }

      toast.success("Course deleted");
      router.push("/instructor/courses");
    } catch (error) {
      toast.error("Failed to delete course");
    }
  };

  if (isLoading) {
    return (
      <DashboardLayout title="Loading Course...">
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
          <p className="text-lg text-gray-600 dark:text-gray-400">Loading course details...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (fetchError || !course) {
    return (
      <DashboardLayout title="Error">
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
          <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-4">
            {fetchError || "Course not found"}
          </h2>
          <Button asChild>
            <Link href="/instructor/courses">Back to My Courses</Link>
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout
      title={`Edit: ${course.title}`}
      description="Update course details, curriculum, settings, and more."
    >
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              {course.title}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Course ID: {courseId} • Created {new Date(course.createdAt).toLocaleDateString()}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" asChild>
              <Link href={`/courses/${courseId}`} target="_blank">
                <Eye className="mr-2 h-4 w-4" />
                Preview Course
              </Link>
            </Button>
            <Button onClick={handleSaveCourse} disabled={isSaving}>
              {isSaving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </div>

        <Tabs defaultValue="basic" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 bg-gray-100 dark:bg-slate-800 rounded-lg p-1">
            <TabsTrigger value="basic">Basic Info</TabsTrigger>
            <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Basic Info Tab */}
          <TabsContent value="basic">
            <Card className="border-none shadow-xl">
              <CardHeader>
                <CardTitle>Course Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="title">Course Title *</Label>
                    <Input
                      id="title"
                      value={course.title || ""}
                      onChange={(e) => handleCourseUpdate("title", e.target.value)}
                      placeholder="e.g., Advanced React & Next.js"
                    />
                  </div>

                  <div>
                    <Label htmlFor="category">Category *</Label>
                    <Select
                      value={course.category || ""}
                      onValueChange={(value) => handleCourseUpdate("category", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="web-development">Web Development</SelectItem>
                        <SelectItem value="mobile-development">Mobile Development</SelectItem>
                        <SelectItem value="data-science">Data Science</SelectItem>
                        <SelectItem value="design">Design</SelectItem>
                        <SelectItem value="business">Business</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={course.description || ""}
                    onChange={(e) => handleCourseUpdate("description", e.target.value)}
                    placeholder="Tell students what they'll learn and why they should enroll..."
                    className="min-h-[160px]"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <Label htmlFor="price">Price ($)</Label>
                    <Input
                      id="price"
                      type="number"
                      value={course.price || 0}
                      onChange={(e) => handleCourseUpdate("price", parseFloat(e.target.value) || 0)}
                      min="0"
                      step="0.01"
                    />
                  </div>

                  <div>
                    <Label htmlFor="level">Difficulty Level</Label>
                    <Select
                      value={course.level || ""}
                      onValueChange={(value) => handleCourseUpdate("level", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="language">Language</Label>
                    <Input
                      id="language"
                      value={course.language || "English"}
                      onChange={(e) => handleCourseUpdate("language", e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <Label>Course Thumbnail</Label>
                  <div className="flex flex-col sm:flex-row gap-4 mt-2">
                    <div className="flex-1">
                      <Input
                        value={course.thumbnail || ""}
                        onChange={(e) => handleCourseUpdate("thumbnail", e.target.value)}
                        placeholder="https://example.com/thumbnail.jpg"
                      />
                    </div>
                    <Button variant="outline" className="shrink-0">
                      <Upload className="mr-2 h-4 w-4" />
                      Upload New
                    </Button>
                  </div>
                  {course.thumbnail && (
                    <div className="mt-4">
                      <img
                        src={course.thumbnail}
                        alt="Course thumbnail"
                        className="max-w-xs rounded-lg shadow-md object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/placeholder-course.jpg";
                        }}
                      />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Curriculum Tab */}
          <TabsContent value="curriculum">
            <Card className="border-none shadow-xl">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Curriculum & Lessons</CardTitle>
                <Dialog open={showLessonDialog} onOpenChange={setShowLessonDialog}>
                  <DialogTrigger asChild>
                    <Button onClick={() => setEditingLesson(null)}>
                      <Plus className="mr-2 h-4 w-4" />
                      Add Lesson
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-3xl">
                    <DialogHeader>
                      <DialogTitle>{editingLesson ? "Edit Lesson" : "Add New Lesson"}</DialogTitle>
                    </DialogHeader>
                    <LessonForm
                      lesson={editingLesson}
                      onSave={handleLessonSave}
                      onCancel={() => {
                        setShowLessonDialog(false);
                        setEditingLesson(null);
                      }}
                    />
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                {lessons.length > 0 ? (
                  <div className="rounded-lg border overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-16">Order</TableHead>
                          <TableHead>Title</TableHead>
                          <TableHead>Duration</TableHead>
                          <TableHead>Video</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {lessons.map((lesson, index) => (
                          <TableRow
                            key={lesson.id}
                            className="hover:bg-gray-50 dark:hover:bg-slate-800/50"
                          >
                            <TableCell>
                              <div className="flex flex-col items-center gap-1">
                                <button
                                  onClick={() => moveLesson(index, "up")}
                                  disabled={index === 0}
                                  className="text-gray-400 hover:text-primary disabled:opacity-30"
                                >
                                  <ChevronUp className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => moveLesson(index, "down")}
                                  disabled={index === lessons.length - 1}
                                  className="text-gray-400 hover:text-primary disabled:opacity-30"
                                >
                                  <ChevronDown className="h-4 w-4" />
                                </button>
                              </div>
                            </TableCell>
                            <TableCell className="font-medium">{lesson.title}</TableCell>
                            <TableCell>
                              {lesson.duration
                                ? `${Math.floor(lesson.duration / 60)}:${(lesson.duration % 60)
                                    .toString()
                                    .padStart(2, "0")}`
                                : "-"}
                            </TableCell>
                            <TableCell>
                              {lesson.videoUrl ? (
                                <a
                                  href={lesson.videoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 hover:underline text-sm"
                                >
                                  View
                                </a>
                              ) : (
                                <span className="text-gray-500 dark:text-gray-400">No video</span>
                              )}
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => {
                                    setEditingLesson(lesson);
                                    setShowLessonDialog(true);
                                  }}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => handleLessonDelete(lesson.id)}
                                >
                                  <Trash2 className="h-4 w-4 text-red-500" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                ) : (
                  <div className="text-center py-16 bg-gray-50 dark:bg-slate-900 rounded-lg">
                    <div className="mx-auto w-20 h-20 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
                      <Plus className="h-10 w-10 text-gray-400 dark:text-gray-500" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">No lessons added yet</h3>
                    <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md mx-auto">
                      Start building your course by adding lessons with videos, descriptions, and
                      materials.
                    </p>
                    <Button onClick={() => setShowLessonDialog(true)}>
                      <Plus className="mr-2 h-4 w-4" />
                      Add Your First Lesson
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Visibility & Features</CardTitle>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="published" className="text-base">
                        Publish Course
                      </Label>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Make this course visible and enrollable for students
                      </p>
                    </div>
                    <Switch
                      id="published"
                      checked={course?.published || false}
                      onCheckedChange={(checked) => handleCourseUpdate("published", checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="featured" className="text-base">
                        Featured Course
                      </Label>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Show on homepage and featured sections
                      </p>
                    </div>
                    <Switch
                      id="featured"
                      checked={course?.featured || false}
                      onCheckedChange={(checked) => handleCourseUpdate("featured", checked)}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-red-600 dark:text-red-400">Danger Zone</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-6 border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 rounded-lg">
                    <h4 className="font-semibold text-red-800 dark:text-red-300 mb-3">
                      Delete This Course
                    </h4>
                    <p className="text-sm text-red-600 dark:text-red-400 mb-6">
                      This action is permanent. All lessons, enrollments, reviews, and earnings data
                      will be deleted.
                    </p>
                    <Button variant="destructive" onClick={handleCourseDelete} className="w-full">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Permanently Delete Course
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <Card>
              <CardHeader>
                <CardTitle>Course Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                  <div className="p-6 border rounded-lg bg-white dark:bg-slate-800 text-center">
                    <div className="text-3xl font-bold text-gray-900 dark:text-white">
                      {lessons.length * 15 || 0}
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                      Estimated Enrollments
                    </p>
                  </div>
                  <div className="p-6 border rounded-lg bg-white dark:bg-slate-800 text-center">
                    <div className="text-3xl font-bold text-gray-900 dark:text-white">
                      ${(course?.price || 0) * 20 || 0}
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                      Potential Revenue
                    </p>
                  </div>
                  <div className="p-6 border rounded-lg bg-white dark:bg-slate-800 text-center">
                    <div className="text-3xl font-bold text-gray-900 dark:text-white">N/A</div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Completion Rate</p>
                  </div>
                </div>

                <div className="text-center py-16 bg-gray-50 dark:bg-slate-900 rounded-lg">
                  <BarChart3 className="h-16 w-16 mx-auto text-gray-300 dark:text-gray-600 mb-6" />
                  <h3 className="text-xl font-semibold mb-3">Advanced Analytics Coming Soon</h3>
                  <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    Once students enroll and engage with your course, you'll see detailed stats here
                    — including completion rates, popular lessons, revenue trends, and student
                    feedback.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}

// Reusable Lesson Form Component
function LessonForm({ lesson, onSave, onCancel }: any) {
  const [formData, setFormData] = useState({
    title: lesson?.title || "",
    videoUrl: lesson?.videoUrl || "",
    duration: lesson?.duration || 0,
    description: lesson?.description || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.videoUrl || formData.duration <= 0) {
      toast.error("Please fill all required fields");
      return;
    }
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Label htmlFor="lesson-title">Lesson Title *</Label>
        <Input
          id="lesson-title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="e.g., Understanding React Hooks"
          required
        />
      </div>

      <div>
        <Label htmlFor="video-url">Video URL *</Label>
        <Input
          id="video-url"
          value={formData.videoUrl}
          onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
          placeholder="https://www.youtube.com/watch?v=..."
          required
        />
      </div>

      <div>
        <Label htmlFor="duration">Duration (minutes) *</Label>
        <Input
          id="duration"
          type="number"
          value={formData.duration}
          onChange={(e) => setFormData({ ...formData, duration: Number(e.target.value) || 0 })}
          min="1"
          required
        />
      </div>

      <div>
        <Label htmlFor="description">Lesson Description (optional)</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Summarize what students will learn in this lesson..."
          className="min-h-[140px]"
        />
      </div>

      <div className="flex justify-end gap-4 pt-6">
        <Button type="button" variant="outline" onClick={onCancel}>
          <X className="mr-2 h-4 w-4" />
          Cancel
        </Button>
        <Button type="submit">
          <Save className="mr-2 h-4 w-4" />
          {lesson ? "Update Lesson" : "Add Lesson"}
        </Button>
      </div>
    </form>
  );
}
