// components/courses/course-card.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Star,
  Users,
  Clock,
  BookOpen,
  Award,
  CheckCircle,
  User,
  ChevronRight,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface CourseCardProps {
  course: {
    id: string;
    title: string;
    description: string;
    thumbnail: string;
    price: number;
    category: string;
    level?: string | null;
    language?: string | null;
    published: boolean;
    featured?: boolean;
    averageRating?: number | null;
    totalRatings?: number | null;
    enrolledStudents?: number | null;
    totalDuration?: number;
    totalLessons?: number;
    instructor?: {
      id: string;
      name: string;
      image?: string | null;
    } | null;
    prerequisites?: string[];
    objectives?: string[];
    createdAt?: Date;
    updatedAt?: Date;
  };
  variant?: "default" | "compact" | "detailed";
  showInstructor?: boolean;
  showProgress?: boolean;
  progress?: number;
  isEnrolled?: boolean;
  isWishlisted?: boolean;
  onWishlistToggle?: () => void;
  className?: string;
  isLoading?: boolean;
}

export default function CourseCard({
  course,
  variant = "default",
  showInstructor = true,
  showProgress = false,
  progress = 0,
  isEnrolled = false,
  isWishlisted = false,
  onWishlistToggle,
  className = "",
  isLoading = false,
}: CourseCardProps) {
  if (isLoading) {
    return <CourseCardSkeleton />;
  }

  // Helper functions (single declaration)
  const formatPrice = (price: number) => (price === 0 ? "Free" : `$${price.toFixed(2)}`);

  const formatDuration = (minutes?: number) => {
    if (!minutes) return "0m";
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const formatRating = (rating?: number | null) => rating?.toFixed(1) || "0.0";

  const formatEnrolledStudents = (count?: number | null) => (count || 0).toLocaleString();

  const getLevelColor = (level?: string | null) => {
    switch (level?.toLowerCase()) {
      case "beginner":
        return "bg-green-100 text-green-800 border-green-200";
      case "intermediate":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "advanced":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

  const truncateText = (text: string, maxLength: number) =>
    text.length <= maxLength ? text : text.substring(0, maxLength) + "...";

  // Compact Variant
  if (variant === "compact") {
    return (
      <div
        className={`group bg-white dark:bg-gray-900 rounded-lg border dark:border-gray-800 overflow-hidden hover:shadow-lg transition-shadow duration-300 ${className}`}
      >
        <Link href={`/courses/${course.id}`} className="block">
          <div className="flex">
            <div className="relative w-32 h-32 shrink-0">
              <Image
                src={course.thumbnail}
                alt={course.title}
                fill
                className="object-cover"
                sizes="128px"
              />
              {!course.published && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="text-xs text-white font-medium px-2 py-1 bg-black/70 rounded">
                    Draft
                  </span>
                </div>
              )}
            </div>

            <div className="flex-1 p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
                    {course.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                    {truncateText(course.description, 100)}
                  </p>
                </div>
                <div className="ml-4 text-right">
                  <div className="text-lg font-bold text-gray-900 dark:text-white">
                    {formatPrice(course.price)}
                  </div>
                  {course.averageRating && (
                    <div className="flex items-center justify-end mt-1">
                      <Star className="h-3 w-3 text-yellow-500 fill-current" />
                      <span className="text-xs text-gray-600 dark:text-gray-400 ml-1">
                        {formatRating(course.averageRating)}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                  {course.level && (
                    <Badge
                      variant="outline"
                      className={`text-xs px-2 py-0.5 ${getLevelColor(course.level)}`}
                    >
                      {course.level}
                    </Badge>
                  )}
                  {course.totalLessons && (
                    <span className="flex items-center">
                      <BookOpen className="h-3 w-3 mr-1" />
                      {course.totalLessons} lessons
                    </span>
                  )}
                </div>

                {showInstructor && course.instructor && (
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <div className="h-6 w-6 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center mr-2">
                      {course.instructor.image ? (
                        <Image
                          src={course.instructor.image}
                          alt={course.instructor.name}
                          width={24}
                          height={24}
                          className="rounded-full"
                        />
                      ) : (
                        <span className="text-xs font-medium">
                          {getInitials(course.instructor.name)}
                        </span>
                      )}
                    </div>
                    {truncateText(course.instructor.name, 15)}
                  </div>
                )}
              </div>
            </div>
          </div>
        </Link>
      </div>
    );
  }

  // Default Variant (Most Common)
  return (
    <div
      className={`group bg-white dark:bg-gray-900 rounded-xl border dark:border-gray-800 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      <Link href={`/courses/${course.id}`} className="block h-full">
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-800">
          <Image
            src={course.thumbnail}
            alt={course.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {!course.published && (
              <Badge variant="secondary" className="px-2 py-1 text-xs bg-black/70 text-white">
                <Eye className="h-3 w-3 mr-1" />
                Draft
              </Badge>
            )}
            {course.featured && (
              <Badge variant="secondary" className="px-2 py-1 text-xs bg-yellow-500 text-white">
                <Award className="h-3 w-3 mr-1" />
                Featured
              </Badge>
            )}
            {course.price === 0 && (
              <Badge variant="secondary" className="px-2 py-1 text-xs bg-green-500 text-white">
                Free
              </Badge>
            )}
          </div>

          {isEnrolled && (
            <div className="absolute top-3 right-3">
              <Badge variant="secondary" className="px-2 py-1 text-xs bg-blue-500 text-white">
                <CheckCircle className="h-3 w-3 mr-1" />
                Enrolled
              </Badge>
            </div>
          )}

          {showProgress && isEnrolled && (
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gray-200 dark:bg-gray-700">
              <div
                className="h-full bg-green-500 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs px-2 py-1">
                {course.category}
              </Badge>
              {course.level && (
                <Badge
                  variant="outline"
                  className={`text-xs px-2 py-1 ${getLevelColor(course.level)}`}
                >
                  {course.level}
                </Badge>
              )}
            </div>

            {onWishlistToggle && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onWishlistToggle();
                }}
              >
                <svg
                  className={`h-4 w-4 ${isWishlisted ? "fill-red-500 text-red-500" : "text-gray-400"}`}
                  fill={isWishlisted ? "currentColor" : "none"}
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </Button>
            )}
          </div>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
            {course.title}
          </h3>

          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
            {truncateText(course.description, 120)}
          </p>

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              {course.averageRating && (
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="ml-1 text-sm font-medium text-gray-900 dark:text-white">
                    {formatRating(course.averageRating)}
                  </span>
                  <span className="ml-1 text-xs text-gray-500 dark:text-gray-400">
                    ({course.totalRatings || 0})
                  </span>
                </div>
              )}
              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                <Users className="h-4 w-4 mr-1" />
                {formatEnrolledStudents(course.enrolledStudents)}
              </div>
              {course.totalDuration && (
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <Clock className="h-4 w-4 mr-1" />
                  {formatDuration(course.totalDuration)}
                </div>
              )}
            </div>
            {course.totalLessons && (
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {course.totalLessons} lessons
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-4 border-t dark:border-gray-800">
            {showInstructor && course.instructor && (
              <div className="flex items-center">
                <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center mr-2 overflow-hidden">
                  {course.instructor.image ? (
                    <Image
                      src={course.instructor.image}
                      alt={course.instructor.name}
                      width={32}
                      height={32}
                      className="rounded-full object-cover"
                    />
                  ) : (
                    <User className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {truncateText(course.instructor.name, 20)}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Instructor</p>
                </div>
              </div>
            )}

            <div className="flex items-center space-x-2">
              <div className="text-right">
                <div className="text-xl font-bold text-gray-900 dark:text-white">
                  {formatPrice(course.price)}
                </div>
                {course.price > 0 && (
                  <div className="text-xs text-gray-500 dark:text-gray-400">One-time payment</div>
                )}
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
            </div>
          </div>

          {showProgress && isEnrolled && (
            <div className="mt-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Your progress
                </span>
                <span className="text-sm font-bold text-gray-900 dark:text-white">{progress}%</span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </Link>
    </div>
  );
}

// Detailed Variant
function DetailedCourseCard({
  course,
  className,
}: {
  course: CourseCardProps["course"];
  className?: string;
}) {
  // Reuse helpers from parent
  const formatDuration = (totalDuration?: number) => {
    if (!totalDuration) return "0m";
    const hours = Math.floor(totalDuration / 60);
    const minutes = totalDuration % 60;
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  };

  const formatEnrolledStudents = (enrolledStudents?: number | null) =>
    (enrolledStudents || 0).toLocaleString();
  const formatRating = (rating?: number | null) => rating?.toFixed(1) || "0.0";

  return (
    <div
      className={`bg-white dark:bg-gray-900 rounded-2xl border dark:border-gray-800 overflow-hidden shadow-xl ${className}`}
    >
      <div className="md:flex">
        <div className="md:w-2/5 relative">
          <div className="relative h-64 md:h-full">
            <Image
              src={course.thumbnail}
              alt={course.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
            {course.price === 0 && (
              <div className="absolute top-4 right-4">
                <Badge className="px-3 py-1 text-sm bg-green-500 text-white">Free</Badge>
              </div>
            )}
          </div>
        </div>

        <div className="md:w-3/5 p-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="px-3 py-1">
                  {course.category}
                </Badge>
                {course.level && (
                  <Badge variant="outline" className="px-3 py-1">
                    {course.level}
                  </Badge>
                )}
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {course.title}
              </h2>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">
              {course.price === 0 ? "Free" : `$${course.price.toFixed(2)}`}
            </div>
          </div>

          <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            {course.description}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {course.totalLessons || 0}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Lessons</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatDuration(course.totalDuration)}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Duration</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatRating(course.averageRating)}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Rating</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatEnrolledStudents(course.enrolledStudents)}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Students</div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 border-t dark:border-gray-800">
            {course.instructor && (
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center mr-3 overflow-hidden">
                  {course.instructor.image ? (
                    <Image
                      src={course.instructor.image}
                      alt={course.instructor.name}
                      width={40}
                      height={40}
                      className="rounded-full object-cover"
                    />
                  ) : (
                    <User className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {course.instructor.name}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Course Instructor</p>
                </div>
              </div>
            )}

            <div className="flex space-x-3">
              <Link href={`/courses/${course.id}`}>
                <Button variant="outline" size="lg">
                  View Details
                </Button>
              </Link>
              <Link href={`/courses/${course.id}/enroll`}>
                <Button size="lg">Enroll Now</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Skeleton
export function CourseCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border dark:border-gray-800 overflow-hidden animate-pulse">
      <div className="aspect-video bg-gray-200 dark:bg-gray-700" />
      <div className="p-5">
        <div className="flex justify-between mb-3">
          <div className="h-6 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
        </div>
        <div className="h-6 w-3/4 bg-gray-200 dark:bg-gray-700 rounded mb-2" />
        <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded mb-4" />
        <div className="flex justify-between mb-4">
          <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
        </div>
        <div className="flex justify-between pt-4 border-t dark:border-gray-800">
          <div className="flex items-center">
            <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700 mr-2" />
            <div>
              <div className="h-3 w-20 bg-gray-200 dark:bg-gray-700 rounded mb-1" />
              <div className="h-2 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>
          </div>
          <div className="h-5 w-5 rounded-full bg-gray-200 dark:bg-gray-700" />
        </div>
      </div>
    </div>
  );
}

// Export variants
CourseCard.Detailed = DetailedCourseCard;
CourseCard.Skeleton = CourseCardSkeleton;
