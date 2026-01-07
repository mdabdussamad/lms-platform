// components/courses/course-header.tsx - FIXED
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Star, 
  Users, 
  Clock, 
  BookOpen, 
  Award, 
  Globe, 
  ChevronRight,
  Share2,
  Bookmark,
  PlayCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface CourseHeaderProps {
  course: {
    id: string;
    title: string;
    description: string;
    thumbnail: string;
    price: number;
    category: string;
    level: string;
    language: string;
    averageRating: number;
    totalRatings: number;
    enrolledStudents: number;
    totalDuration: number;
    totalLessons: number;
    instructor?: {
      id: string;
      name: string;
      image?: string | null;
      bio?: string | null;
    } | null;
    isEnrolled?: boolean;
    isPublished?: boolean;
    featured?: boolean;
    certificate?: boolean; // ADD THIS FIELD
    prerequisites?: string[];
    objectives?: string[];
    createdAt?: Date;
    updatedAt?: Date;
  };
  isLoading?: boolean;
}

export default function CourseHeader({ course, isLoading }: CourseHeaderProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(true);

  if (isLoading) {
    return <CourseHeaderSkeleton />;
  }

  const formatPrice = (price: number) => {
    return price === 0 ? "Free" : `$${price.toFixed(2)}`;
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: course.title,
          text: course.description,
          url: window.location.href,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-6">
          <Link href="/" className="hover:text-gray-700 dark:hover:text-gray-300">
            Home
          </Link>
          <ChevronRight className="h-4 w-4 mx-2" />
          <Link href="/courses" className="hover:text-gray-700 dark:hover:text-gray-300">
            Courses
          </Link>
          <ChevronRight className="h-4 w-4 mx-2" />
          <span className="text-gray-700 dark:text-gray-300">{course.category}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Course Info */}
          <div className="space-y-6">
            {/* Course Category & Level Badges */}
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="px-3 py-1">
                {course.category}
              </Badge>
              <Badge 
                variant={course.level === 'beginner' ? 'default' : course.level === 'intermediate' ? 'secondary' : 'destructive'}
                className="px-3 py-1"
              >
                {course.level.charAt(0).toUpperCase() + course.level.slice(1)}
              </Badge>
              {course.price === 0 && (
                <Badge variant="outline" className="px-3 py-1 bg-green-50 text-green-700 border-green-200">
                  Free
                </Badge>
              )}
              {course.featured && (
                <Badge variant="outline" className="px-3 py-1 bg-yellow-50 text-yellow-700 border-yellow-200">
                  Featured
                </Badge>
              )}
            </div>

            {/* Course Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
              {course.title}
            </h1>

            {/* Course Description */}
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {course.description}
            </p>

            {/* Course Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4">
              <div className="flex items-center space-x-2">
                <Star className="h-5 w-5 text-yellow-500" />
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {course.averageRating.toFixed(1)}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    ({course.totalRatings} ratings)
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-blue-500" />
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {course.enrolledStudents.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Students
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-purple-500" />
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {formatDuration(course.totalDuration)}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Duration
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <BookOpen className="h-5 w-5 text-green-500" />
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {course.totalLessons}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Lessons
                  </p>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center space-x-2">
                <Globe className="h-4 w-4" />
                <span>{course.language}</span>
              </div>
              {/* ADDED OPTIONAL CHAINING FOR CERTIFICATE */}
              {course.certificate && (
                <div className="flex items-center space-x-2">
                  <Award className="h-4 w-4" />
                  <span>Certificate of Completion</span>
                </div>
              )}
            </div>

            {/* Prerequisites */}
            {course.prerequisites && course.prerequisites.length > 0 && (
              <div className="pt-4 border-t dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Prerequisites
                </h3>
                <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-300">
                  {course.prerequisites.map((prereq, index) => (
                    <li key={index}>{prereq}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Column - Thumbnail & Action Buttons */}
          <div className="space-y-6">
            {/* Course Thumbnail */}
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <div className="aspect-video relative bg-gray-100 dark:bg-gray-800">
                {isImageLoading && (
                  <div className="absolute inset-0 animate-pulse bg-gray-200 dark:bg-gray-700" />
                )}
                <Image
                  src={course.thumbnail}
                  alt={course.title}
                  fill
                  className={`object-cover transition-opacity duration-300 ${
                    isImageLoading ? 'opacity-0' : 'opacity-100'
                  }`}
                  onLoadingComplete={() => setIsImageLoading(false)}
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <PlayCircle className="h-16 w-16 text-white opacity-80 hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>
            </div>

            {/* Price & Actions */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {formatPrice(course.price)}
                  </p>
                  {course.price > 0 && (
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      One-time payment
                    </p>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setIsBookmarked(!isBookmarked)}
                    className="rounded-full"
                  >
                    <Bookmark
                      className={`h-5 w-5 ${
                        isBookmarked ? 'fill-current' : ''
                      }`}
                    />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleShare}
                    className="rounded-full"
                  >
                    <Share2 className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Button
                  className="w-full py-6 text-lg font-semibold"
                  size="lg"
                  variant={course.isEnrolled ? "outline" : "default"}
                >
                  {course.isEnrolled ? (
                    <>
                      <BookOpen className="mr-2 h-5 w-5" />
                      Continue Learning
                    </>
                  ) : (
                    `Enroll Now - ${formatPrice(course.price)}`
                  )}
                </Button>

                {!course.isEnrolled && course.price > 0 && (
                  <Button
                    variant="outline"
                    className="w-full py-6 text-lg font-semibold"
                    size="lg"
                  >
                    Add to Wishlist
                  </Button>
                )}

                <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                  30-day money-back guarantee • Lifetime access
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CourseHeaderSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb Skeleton */}
        <div className="flex items-center space-x-2 mb-6">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-4" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-4" />
          <Skeleton className="h-4 w-24" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column Skeleton */}
          <div className="space-y-6">
            <div className="flex gap-2">
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-6 w-24" />
            </div>
            
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-24 w-full" />
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-8 w-16" />
                  <Skeleton className="h-4 w-20" />
                </div>
              ))}
            </div>
          </div>

          {/* Right Column Skeleton */}
          <div className="space-y-6">
            <Skeleton className="aspect-video rounded-xl" />
            <Skeleton className="h-48 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}