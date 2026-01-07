// types/index.ts
export interface User {
  id: string;
  name: string;
  email: string;
  role: "STUDENT" | "INSTRUCTOR" | "ADMIN";
  image?: string;
  bio?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string;
  published: boolean;
  level?: "beginner" | "intermediate" | "advanced";
  language: string;
  featured: boolean;
  averageRating: number;
  totalRatings: number;
  prerequisites: string[];
  objectives: string[];
  instructorId: string;
  instructor: User;
  lessons: Lesson[];
  enrollments: Enrollment[];
  reviews: Review[];
  resources: Resource[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Lesson {
  id: string;
  title: string;
  videoUrl: string;
  duration: number;
  order: number;
  description?: string;
  courseId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  progress: number;
  completedLessons: string[];
  enrolledAt: Date;
  lastAccessedAt: Date;
  user: User;
  course: Course;
}

export interface Review {
  id: string;
  rating: number;
  comment?: string;
  userId: string;
  courseId: string;
  user: User;
  course: Course;
  createdAt: Date;
  updatedAt: Date;
}