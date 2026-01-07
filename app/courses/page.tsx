// app/courses/page.tsx
import CourseCard from "@/components/courses/course-card";
import { prisma } from "@/lib/prisma";
import AdvancedSearch from "@/components/courses/advanced-search";
import { Suspense } from "react";
import CoursesSortSelect from "@/components/courses/courses-sort-select";

interface CoursesPageProps {
  searchParams: Promise<{
    category?: string;
    search?: string;
    level?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
  }>;
}

export default async function CoursesPage({ searchParams }: CoursesPageProps) {
  const { 
    category,
    search,
    level,
    minPrice,
    maxPrice,
    sort = "newest", 
  } =
    await searchParams;

  // Build where clause
  const where: any = {
    published: true,
  };

  if (category && category !== "all") {
    where.category = category;
  }

  if (search) {
    where.OR = [
      { title: { contains: search, mode: "insensitive" } },
      { description: { contains: search, mode: "insensitive" } },
      { instructor: { name: { contains: search, mode: "insensitive" } } },
    ];
  }

  if (level && level !== "all") {
    where.level = level;
  }

  if (minPrice || maxPrice) {
    where.price = {};
    if (minPrice) where.price.gte = parseFloat(minPrice);
    if (maxPrice) where.price.lte = parseFloat(maxPrice);
  }

  // Build orderBy
  let orderBy: any = { createdAt: "desc" };

  switch (sort) {
    case "popular":
      orderBy = { enrollments: { _count: "desc" } };
      break;
    case "price-low":
      orderBy = { price: "asc" };
      break;
    case "price-high":
      orderBy = { price: "desc" };
      break;
    case "rating":
      orderBy = { averageRating: "desc" };
      break;
    case "newest":
    default:
      orderBy = { createdAt: "asc" };
    "newest" 
  }

  // Fetch courses — include instructor.id to satisfy CourseCard props
  const courses = await prisma.course.findMany({
    where,
    include: {
      instructor: {
        select: {
          id: true,
          name: true,
          image: true,
        },
      },
      _count: {
        select: {
          enrollments: true,
          lessons: true,
          reviews: true,
        },
      },
    },
    orderBy,
  });

  // Get categories with counts (only published courses)
  const categoryGroups = await prisma.course.groupBy({
    by: ["category"],
    where: { published: true },
    _count: { category: true },
  });

  // Transform to simple array expected by AdvancedSearch
  const categories = categoryGroups.map((group) => ({
    category: group.category,
    count: group._count.category,
  }));

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-4">Browse All Courses</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Discover high-quality courses from expert instructors
        </p>
      </div>

      {/* Advanced Search Filters */}
      <Suspense fallback={<div className="mb-8">Loading filters...</div>}>
        <AdvancedSearch categories={categories} />
      </Suspense>

      <div className="mt-8">
        {courses.length > 0 ? (
          <>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
              <p className="text-gray-600 dark:text-gray-400">
                Showing <strong>{courses.length}</strong> course
                {courses.length !== 1 ? "s" : ""}
              </p>

              <CoursesSortSelect defaultValue={sort} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <h3 className="text-2xl font-semibold mb-3">No courses found</h3>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Try adjusting your search or filters to find what you're looking
              for.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
