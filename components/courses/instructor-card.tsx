// components/courses/instructor-card.tsx - COMPLETE
"use client";

import Image from "next/image";
import Link from "next/link";
import { 
  User, 
  Award, 
  Users, 
  BookOpen, 
  Star, 
  Globe, 
  Mail,
  Linkedin,
  Twitter,
  Github,
  Calendar,
  GraduationCap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface InstructorCardProps {
  instructor: {
    id: string;
    name: string;
    image?: string | null;
    bio?: string | null;
    title?: string;
    company?: string;
    rating?: number;
    totalReviews?: number;
    totalStudents?: number;
    totalCourses?: number;
    expertise?: string[];
    socialLinks?: {
      linkedin?: string;
      twitter?: string;
      github?: string;
      website?: string;
    };
    joinedDate?: string;
    email?: string | null;
    role?: string;
    isActive?: boolean;
    createdAt?: Date;
  } | null;
  compact?: boolean;
  showContact?: boolean;
  className?: string;
  isLoading?: boolean;
}

export default function InstructorCard({
  instructor,
  compact = false,
  showContact = false,
  className = "",
  isLoading = false,
}: InstructorCardProps) {
  if (isLoading) {
    return <InstructorCardSkeleton />;
  }

  if (!instructor) {
    return (
      <div className="bg-white dark:bg-gray-900 rounded-xl border dark:border-gray-800 p-6 text-center">
        <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500 dark:text-gray-400">Instructor information not available</p>
      </div>
    );
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map(word => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      year: 'numeric'
    }).format(date);
  };

  const SocialIcon = ({ platform, url }: { platform: string; url?: string }) => {
    if (!url) return null;
    
    const icons: Record<string, React.ReactNode> = {
      linkedin: <Linkedin className="h-4 w-4" />,
      twitter: <Twitter className="h-4 w-4" />,
      github: <Github className="h-4 w-4" />,
      website: <Globe className="h-4 w-4" />,
    };

    const icon = icons[platform];
    if (!icon) return null;

    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      >
        {icon}
      </a>
    );
  };

  // Compact variant
  if (compact) {
    return (
      <div className={`bg-white dark:bg-gray-900 rounded-lg border dark:border-gray-800 p-4 ${className}`}>
        <div className="flex items-center space-x-3">
          {/* Avatar */}
          <Avatar className="h-12 w-12">
            <AvatarImage src={instructor.image || ""} />
            <AvatarFallback className="bg-blue-100 text-blue-800">
              {getInitials(instructor.name)}
            </AvatarFallback>
          </Avatar>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <Link href={`/instructors/${instructor.id}`}>
              <h3 className="font-semibold text-gray-900 dark:text-white truncate hover:text-blue-600 dark:hover:text-blue-400">
                {instructor.name}
              </h3>
            </Link>
            {instructor.title && (
              <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                {instructor.title}
              </p>
            )}
            {instructor.rating && (
              <div className="flex items-center mt-1">
                <Star className="h-3 w-3 text-yellow-500 fill-current" />
                <span className="text-xs font-medium ml-1">
                  {instructor.rating.toFixed(1)}
                </span>
                {instructor.totalReviews && (
                  <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                    ({instructor.totalReviews})
                  </span>
                )}
              </div>
            )}
          </div>

          {/* View Profile Button */}
          <Link href={`/instructors/${instructor.id}`}>
            <Button variant="ghost" size="sm" className="whitespace-nowrap">
              View Profile
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div className={`bg-white dark:bg-gray-900 rounded-xl border dark:border-gray-800 overflow-hidden ${className}`}>
      {/* Header */}
      <div className="bg-linear-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6">
        <div className="flex items-center space-x-4">
          {/* Avatar */}
          <Avatar className="h-20 w-20 border-4 border-white dark:border-gray-900">
            <AvatarImage src={instructor.image || ""} />
            <AvatarFallback className="bg-blue-100 text-blue-800 text-xl">
              {getInitials(instructor.name)}
            </AvatarFallback>
          </Avatar>

          {/* Basic Info */}
          <div className="flex-1">
            <Link href={`/instructors/${instructor.id}`}>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400">
                {instructor.name}
              </h2>
            </Link>
            
            {instructor.title && (
              <p className="text-lg text-gray-700 dark:text-gray-300 mt-1">
                {instructor.title}
              </p>
            )}
            
            {instructor.company && (
              <p className="text-gray-600 dark:text-gray-400">
                {instructor.company}
              </p>
            )}

            {/* Stats */}
            <div className="flex flex-wrap gap-4 mt-3">
              {instructor.rating !== undefined && (
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="ml-1 font-medium">{instructor.rating.toFixed(1)}</span>
                  {instructor.totalReviews && (
                    <span className="ml-1 text-gray-500 dark:text-gray-400">
                      ({instructor.totalReviews} reviews)
                    </span>
                  )}
                </div>
              )}

              {instructor.totalStudents !== undefined && (
                <div className="flex items-center">
                  <Users className="h-4 w-4 text-blue-500" />
                  <span className="ml-1">
                    {instructor.totalStudents.toLocaleString()} students
                  </span>
                </div>
              )}

              {instructor.totalCourses !== undefined && (
                <div className="flex items-center">
                  <BookOpen className="h-4 w-4 text-green-500" />
                  <span className="ml-1">{instructor.totalCourses} courses</span>
                </div>
              )}
            </div>
          </div>

          {/* Contact Button */}
          {showContact && (
            <Button variant="outline" className="whitespace-nowrap">
              <Mail className="h-4 w-4 mr-2" />
              Contact
            </Button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Bio */}
        {instructor.bio && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              About
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              {instructor.bio}
            </p>
          </div>
        )}

        {/* Expertise */}
        {instructor.expertise && instructor.expertise.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Expertise
            </h3>
            <div className="flex flex-wrap gap-2">
              {instructor.expertise.map((skill, index) => (
                <Badge key={index} variant="secondary" className="px-3 py-1">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Additional Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t dark:border-gray-800">
          {instructor.email && (
            <div className="flex items-center">
              <Mail className="h-4 w-4 text-gray-400 mr-3" />
              <span className="text-gray-600 dark:text-gray-400">{instructor.email}</span>
            </div>
          )}

          {instructor.joinedDate && (
            <div className="flex items-center">
              <Calendar className="h-4 w-4 text-gray-400 mr-3" />
              <span className="text-gray-600 dark:text-gray-400">
                Joined {formatDate(instructor.joinedDate)}
              </span>
            </div>
          )}

          {instructor.role && (
            <div className="flex items-center">
              <GraduationCap className="h-4 w-4 text-gray-400 mr-3" />
              <span className="text-gray-600 dark:text-gray-400 capitalize">{instructor.role}</span>
            </div>
          )}

          {instructor.isActive !== undefined && (
            <div className="flex items-center">
              <div className={`h-2 w-2 rounded-full mr-3 ${instructor.isActive ? 'bg-green-500' : 'bg-gray-400'}`} />
              <span className="text-gray-600 dark:text-gray-400">
                {instructor.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>
          )}
        </div>

        {/* Social Links */}
        {instructor.socialLinks && (
          <div className="pt-4 border-t dark:border-gray-800">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Connect
            </h3>
            <div className="flex space-x-2">
              <SocialIcon platform="linkedin" url={instructor.socialLinks.linkedin} />
              <SocialIcon platform="twitter" url={instructor.socialLinks.twitter} />
              <SocialIcon platform="github" url={instructor.socialLinks.github} />
              <SocialIcon platform="website" url={instructor.socialLinks.website} />
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t dark:border-gray-800">
          <Link href={`/instructors/${instructor.id}`} className="flex-1">
            <Button variant="outline" className="w-full">
              View Full Profile
            </Button>
          </Link>
          
          <Link href={`/courses?instructor=${instructor.id}`} className="flex-1">
            <Button className="w-full">
              View Courses
            </Button>
          </Link>
          
          {showContact && (
            <Button variant="ghost" className="flex-1">
              <Mail className="h-4 w-4 mr-2" />
              Send Message
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// Skeleton Component
export function InstructorCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border dark:border-gray-800 overflow-hidden animate-pulse">
      {/* Header Skeleton */}
      <div className="bg-linear-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6">
        <div className="flex items-center space-x-4">
          <Skeleton className="h-20 w-20 rounded-full" />
          <div className="flex-1 space-y-3">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-24" />
            <div className="flex space-x-4">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-16" />
            </div>
          </div>
          <Skeleton className="h-10 w-24" />
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="p-6 space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>

        <div className="space-y-2">
          <Skeleton className="h-5 w-24" />
          <div className="flex flex-wrap gap-2">
            <Skeleton className="h-6 w-16" />
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-6 w-14" />
            <Skeleton className="h-6 w-18" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t dark:border-gray-800">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-28" />
        </div>

        <div className="space-y-2 pt-4 border-t dark:border-gray-800">
          <Skeleton className="h-5 w-20" />
          <div className="flex space-x-2">
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-8 w-8 rounded-full" />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t dark:border-gray-800">
          <Skeleton className="h-10 flex-1" />
          <Skeleton className="h-10 flex-1" />
          <Skeleton className="h-10 flex-1" />
        </div>
      </div>
    </div>
  );
}

// Compact Skeleton
export function InstructorCardCompactSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg border dark:border-gray-800 p-4 animate-pulse">
      <div className="flex items-center space-x-3">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-3 w-20" />
        </div>
        <Skeleton className="h-8 w-20" />
      </div>
    </div>
  );
}

// Export skeletons
InstructorCard.Skeleton = InstructorCardSkeleton;
InstructorCard.CompactSkeleton = InstructorCardCompactSkeleton;