// app/instructor/courses/[id]/edit/page.tsx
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
  Plus, Edit, Trash2, Eye, EyeOff, Upload, 
  Save, X, ChevronUp, ChevronDown,
  BarChart3
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function EditCoursePage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;
  
  const [course, setCourse] = useState<any>(null);
  const [lessons, setLessons] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [showLessonDialog, setShowLessonDialog] = useState(false);
  const [editingLesson, setEditingLesson] = useState<any>(null);

  useEffect(() => {
    if (courseId) {
      fetchCourse();
    }
  }, [courseId]);

  const fetchCourse = async () => {
    try {
      const response = await fetch(`/api/courses/${courseId}`);
      if (response.ok) {
        const data = await response.json();
        setCourse(data);
        setLessons(data.lessons || []);
      }
    } catch (error) {
      console.error("Error fetching course:", error);
      toast.error("Failed to load course");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCourseUpdate = async (field: string, value: any) => {
    setCourse({ ...course, [field]: value });
    
    try {
      await fetch(`/api/courses/${courseId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: value }),
      });
      toast.success("Course updated");
    } catch (error) {
      toast.error("Failed to update course");
    }
  };

  const handleSaveCourse = async () => {
    setIsSaving(true);
    try {
      const response = await fetch(`/api/courses/${courseId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(course),
      });

      if (response.ok) {
        toast.success("Course saved successfully");
      } else {
        throw new Error("Failed to save course");
      }
    } catch (error) {
      toast.error("Failed to save course");
    } finally {
      setIsSaving(false);
    }
  };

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

      if (response.ok) {
        const savedLesson = await response.json();
        
        if (lessonData.id) {
          setLessons(lessons.map(l => l.id === savedLesson.id ? savedLesson : l));
        } else {
          setLessons([...lessons, savedLesson]);
        }
        
        setShowLessonDialog(false);
        setEditingLesson(null);
        toast.success("Lesson saved");
      }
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

      if (response.ok) {
        setLessons(lessons.filter(l => l.id !== lessonId));
        toast.success("Lesson deleted");
      }
    } catch (error) {
      toast.error("Failed to delete lesson");
    }
  };

  const moveLesson = async (index: number, direction: 'up' | 'down') => {
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === lessons.length - 1)
    ) {
      return;
    }

    const newIndex = direction === 'up' ? index - 1 : index + 1;
    const updatedLessons = [...lessons];
    [updatedLessons[index], updatedLessons[newIndex]] = [updatedLessons[newIndex], updatedLessons[index]];
    setLessons(updatedLessons);

    // Update order in backend
    try {
      await fetch(`/api/courses/${courseId}/lessons/order`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessons: updatedLessons.map((l, i) => ({ id: l.id, order: i })) }),
      });
    } catch (error) {
      console.error("Failed to update lesson order:", error);
    }
  };

  const handleCourseDelete = async () => {
    if (!confirm("Are you sure you want to delete this course? This action cannot be undone.")) {
      return;
    }

    try {
      const response = await fetch(`/api/courses/${courseId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast.success("Course deleted");
        router.push("/instructor/courses");
      }
    } catch (error) {
      toast.error("Failed to delete course");
    }
  };

  if (isLoading) {
    return <div className="flex justify-center p-8">Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Edit Course</h1>
          <p className="text-gray-600">Manage your course content and settings</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => router.push(`/courses/${courseId}`)}
          >
            <Eye className="mr-2 h-4 w-4" />
            Preview
          </Button>
          <Button onClick={handleSaveCourse} disabled={isSaving}>
            <Save className="mr-2 h-4 w-4" />
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="basic" className="space-y-6">
        <TabsList>
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Basic Info Tab */}
        <TabsContent value="basic">
          <Card>
            <CardHeader>
              <CardTitle>Course Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="title">Course Title</Label>
                  <Input
                    id="title"
                    value={course?.title || ""}
                    onChange={(e) => handleCourseUpdate("title", e.target.value)}
                    placeholder="e.g., Learn React from Scratch"
                  />
                </div>

                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={course?.category || ""}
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
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={course?.description || ""}
                  onChange={(e) => handleCourseUpdate("description", e.target.value)}
                  placeholder="Describe what students will learn..."
                  className="min-h-[150px]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <Label htmlFor="price">Price ($)</Label>
                  <Input
                    id="price"
                    type="number"
                    value={course?.price || 0}
                    onChange={(e) => handleCourseUpdate("price", parseFloat(e.target.value))}
                    min="0"
                    step="0.01"
                  />
                </div>

                <div>
                  <Label htmlFor="level">Level</Label>
                  <Select
                    value={course?.level || ""}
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
                    value={course?.language || "English"}
                    onChange={(e) => handleCourseUpdate("language", e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="thumbnail">Thumbnail URL</Label>
                <div className="flex gap-4">
                  <Input
                    id="thumbnail"
                    value={course?.thumbnail || ""}
                    onChange={(e) => handleCourseUpdate("thumbnail", e.target.value)}
                    placeholder="https://example.com/image.jpg"
                  />
                  <Button variant="outline">
                    <Upload className="mr-2 h-4 w-4" />
                    Upload
                  </Button>
                </div>
                {course?.thumbnail && (
                  <div className="mt-2">
                    <img
                      src={course.thumbnail}
                      alt="Course thumbnail"
                      className="w-48 h-32 object-cover rounded-lg"
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Curriculum Tab */}
        <TabsContent value="curriculum">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Course Curriculum</CardTitle>
              <Dialog open={showLessonDialog} onOpenChange={setShowLessonDialog}>
                <DialogTrigger asChild>
                  <Button onClick={() => setEditingLesson(null)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Lesson
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>
                      {editingLesson ? "Edit Lesson" : "Add New Lesson"}
                    </DialogTitle>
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
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">Order</TableHead>
                      <TableHead>Title</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Video URL</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {lessons.map((lesson, index) => (
                      <TableRow key={lesson.id}>
                        <TableCell>
                          <div className="flex flex-col gap-1">
                            <button
                              onClick={() => moveLesson(index, 'up')}
                              disabled={index === 0}
                              className="disabled:opacity-30"
                            >
                              <ChevronUp className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => moveLesson(index, 'down')}
                              disabled={index === lessons.length - 1}
                              className="disabled:opacity-30"
                            >
                              <ChevronDown className="h-4 w-4" />
                            </button>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{lesson.title}</TableCell>
                        <TableCell>
                          {Math.floor(lesson.duration / 60)}:
                          {(lesson.duration % 60).toString().padStart(2, '0')}
                        </TableCell>
                        <TableCell>
                          <a
                            href={lesson.videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline text-sm truncate max-w-[200px] block"
                          >
                            {lesson.videoUrl}
                          </a>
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
              ) : (
                <div className="text-center py-12">
                  <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <Plus className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">No lessons yet</h3>
                  <p className="text-gray-500 mb-6">
                    Add your first lesson to start building your course curriculum.
                  </p>
                  <Button onClick={() => setShowLessonDialog(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add First Lesson
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Course Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="published">Publish Course</Label>
                    <p className="text-sm text-gray-500">
                      Make this course available to students
                    </p>
                  </div>
                  <Switch
                    id="published"
                    checked={course?.published || false}
                    onCheckedChange={(checked) => handleCourseUpdate("published", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="featured">Featured Course</Label>
                    <p className="text-sm text-gray-500">
                      Highlight this course on the homepage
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
                <CardTitle>Danger Zone</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 border border-red-200 bg-red-50 rounded-lg">
                  <h4 className="font-semibold text-red-800 mb-2">Delete Course</h4>
                  <p className="text-sm text-red-600 mb-4">
                    Once you delete a course, there is no going back. Please be certain.
                  </p>
                  <Button
                    variant="destructive"
                    onClick={handleCourseDelete}
                    className="w-full"
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete Course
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
              <CardTitle>Course Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="p-6 border rounded-lg">
                  <div className="text-2xl font-bold">0</div>
                  <p className="text-sm text-gray-500">Total Enrollments</p>
                </div>
                <div className="p-6 border rounded-lg">
                  <div className="text-2xl font-bold">$0.00</div>
                  <p className="text-sm text-gray-500">Total Revenue</p>
                </div>
                <div className="p-6 border rounded-lg">
                  <div className="text-2xl font-bold">0%</div>
                  <p className="text-sm text-gray-500">Completion Rate</p>
                </div>
              </div>
              
              <div className="text-center py-12">
                <BarChart3 className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Analytics Coming Soon</h3>
                <p className="text-gray-500">
                  Detailed analytics will be available once you have enrolled students.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Lesson Form Component
function LessonForm({ lesson, onSave, onCancel }: any) {
  const [formData, setFormData] = useState({
    title: lesson?.title || "",
    videoUrl: lesson?.videoUrl || "",
    duration: lesson?.duration || 0,
    description: lesson?.description || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="lesson-title">Lesson Title</Label>
        <Input
          id="lesson-title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="e.g., Introduction to React"
          required
        />
      </div>

      <div>
        <Label htmlFor="video-url">Video URL</Label>
        <Input
          id="video-url"
          value={formData.videoUrl}
          onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
          placeholder="https://youtube.com/watch?v=..."
          required
        />
      </div>

      <div>
        <Label htmlFor="duration">Duration (minutes)</Label>
        <Input
          id="duration"
          type="number"
          value={formData.duration}
          onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
          min="1"
          required
        />
      </div>

      <div>
        <Label htmlFor="description">Description (Optional)</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Brief description of what this lesson covers..."
          className="min-h-[100px]"
        />
      </div>

      <div className="flex justify-end gap-2 pt-4">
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