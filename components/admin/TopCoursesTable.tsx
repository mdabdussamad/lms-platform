// components/admin/TopCoursesTable.tsx
"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import { Badge } from "lucide-react";

async function getTopCourses() {
  return prisma.course.findMany({
    take: 5,
    orderBy: { enrollments: { _count: "desc" } },
    include: { _count: { select: { enrollments: true } } },
  });
}

export async function TopCoursesTable() {
  const courses = await getTopCourses();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Performing Courses</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {courses.map((course: any) => (
            <div key={course.id} className="flex items-center justify-between">
              <div>
                <p className="font-medium">{course.title}</p>
                <p className="text-sm text-muted-foreground">{course.category}</p>
              </div>
              <Badge>{course._count.enrollments} enrollments</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}