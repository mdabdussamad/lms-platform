// components/admin/courses-table.tsx
"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  DollarSign,
  Users,
} from "lucide-react";
import Link from "next/link";

interface Course {
  id: string;
  title: string;
  category: string;
  price: number;
  published: boolean;
  featured: boolean;
  thumbnail: string;
  createdAt: string;
  instructor: {
    name: string;
    image?: string;
  };
  _count: {
    enrollments: number;
    lessons: number;
  };
}

interface AdminCoursesTableProps {
  courses: Course[];
}

export default function AdminCoursesTable({ courses }: AdminCoursesTableProps) {
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  const handlePublishToggle = async (courseId: string, published: boolean) => {
    try {
      const response = await fetch(`/api/admin/courses/${courseId}/publish`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: !published }),
      });

      if (response.ok) {
        window.location.reload();
      }
    } catch (error) {
      console.error("Error toggling publish:", error);
    }
  };

  const handleDeleteCourse = async (courseId: string) => {
    if (!confirm("Are you sure you want to delete this course?")) return;

    setIsDeleting(courseId);
    try {
      const response = await fetch(`/api/admin/courses/${courseId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        window.location.reload();
      }
    } catch (error) {
      console.error("Error deleting course:", error);
    } finally {
      setIsDeleting(null);
    }
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Course</TableHead>
            <TableHead>Instructor</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Enrollments</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Created</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {courses.map((course) => (
            <TableRow key={course.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-16 rounded overflow-hidden">
                    <AvatarImage src={course.thumbnail} className="object-cover" />
                    <AvatarFallback>
                      {course.title?.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium line-clamp-1">{course.title}</p>
                    <p className="text-sm text-gray-500">
                      {course.category}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={course.instructor.image} />
                    <AvatarFallback>
                      {course.instructor.name?.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm">{course.instructor.name}</span>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center">
                  <DollarSign className="h-4 w-4 mr-1" />
                  <span className="font-medium">{course.price}</span>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1 text-gray-500" />
                  <span>{course._count.enrollments}</span>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant={course.published ? "default" : "secondary"}>
                  {course.published ? "Published" : "Draft"}
                </Badge>
                {course.featured && (
                  <Badge variant="outline" className="ml-2">
                    Featured
                  </Badge>
                )}
              </TableCell>
              <TableCell>
                {new Date(course.createdAt).toLocaleDateString()}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Link href={`/courses/${course.id}`}>
                    <Button variant="ghost" size="icon">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </Link>
                  
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handlePublishToggle(course.id, course.published)}
                  >
                    {course.published ? (
                      <XCircle className="h-4 w-4 text-yellow-600" />
                    ) : (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    )}
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteCourse(course.id)}
                    disabled={isDeleting === course.id}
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
  );
}