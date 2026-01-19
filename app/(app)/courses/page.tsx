// app/(app)/courses/page.tsx
import { prisma } from "@/lib/prisma";
import CourseCard from "@/components/courses/course-card"; // adjust path if needed

export default async function CoursesPage() {
  const courses = await prisma.course.findMany({
    where: { published: true },
    include: {
      instructor: {
        select: {
          id: true,
          name: true,
          image: true,
        },
      },
      lessons: {
        select: {
          duration: true,
        },
      },
      _count: {
        select: {
          lessons: true,
          enrollments: true,
          reviews: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  // Transform courses to match CourseCard expected type (make name non-nullable)
  const formattedCourses = courses.map((course) => ({
    ...course,
    thumbnail: course.thumbnail ?? "/placeholder-course.jpg", // fallback for null
    instructor: course.instructor
      ? {
          ...course.instructor,
          name: course.instructor.name ?? "Unknown Instructor", // ← fix null name
        }
      : null,
  }));

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Explore Our Courses</h1>

      {formattedCourses.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl text-muted-foreground">No courses available yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {formattedCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={{
                ...course,
                // Ensure name is always string (non-null)
                instructor: course.instructor || null,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}