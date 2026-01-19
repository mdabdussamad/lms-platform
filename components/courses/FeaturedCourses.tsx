// components/courses/FeaturedCourses.tsx
"use client";

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Users, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const featuredCourses = [
  {
    id: "1",
    title: "Next.js 14 & App Router Masterclass",
    instructor: "Md Rahman",
    rating: 4.9,
    reviews: 342,
    students: 1240,
    duration: "18 hours",
    price: 89.99,
    image: "/course-nextjs.jpg", // Add real image in /public/
  },
  {
    id: "2",
    title: "Advanced TypeScript & Design Patterns",
    instructor: "Sarah Chen",
    rating: 4.8,
    reviews: 289,
    students: 980,
    duration: "22 hours",
    price: 99.99,
    image: "/course-typescript.jpg",
  },
  {
    id: "3",
    title: "Full-Stack AI Applications with LangChain",
    instructor: "Alex Kim",
    rating: 4.7,
    reviews: 156,
    students: 670,
    duration: "15 hours",
    price: 79.99,
    image: "/course-ai.jpg",
  },
];

export default function FeaturedCourses() {
  return (
    <section className="py-16 md:py-24 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Courses
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Discover our most popular and highest-rated courses hand-picked by our team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCourses.map((course) => (
            <Card 
              key={course.id} 
              className="overflow-hidden border border-gray-200 dark:border-gray-800 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block px-3 py-1 bg-primary/90 text-white text-sm font-medium rounded-full">
                    Featured
                  </span>
                </div>
              </div>

              <CardHeader className="p-6 pb-3">
                <CardTitle className="text-xl line-clamp-2 mb-2 group-hover:text-primary transition-colors">
                  {course.title}
                </CardTitle>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  by {course.instructor}
                </p>
              </CardHeader>

              <CardContent className="px-6 pb-4">
                <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    <span>{course.rating}</span>
                    <span>({course.reviews})</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{course.students.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                  </div>
                </div>

                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  ${course.price}
                </div>
              </CardContent>

              <CardFooter className="p-6 pt-0">
                <Button asChild className="w-full">
                  <Link href={`/courses/${course.id}`}>
                    Enroll Now
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link href="/courses">
              View All Courses
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}