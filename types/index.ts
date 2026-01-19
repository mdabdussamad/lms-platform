// types/index.ts
export interface User {
  id: string;
  name: string;
  email: string;
  password?: string | null;
  role: "STUDENT" | "INSTRUCTOR" | "ADMIN";
  image?: string | null;
  emailVerified?: Date | null;
  isActive: boolean;
  bio?: string | null;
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
  level: string;
  language: string;
  featured: boolean;
  averageRating: number;
  totalRatings: number;
  enrolledStudents: number;
  totalDuration: number;
  prerequisites: string[];
  objectives: string[];
  instructorId: string;
  archived: boolean;
  createdAt: Date;
  updatedAt: Date;

  // Relations (optional in queries, but typed here)
  instructor?: User;
  lessons?: Lesson[];
  enrollments?: Enrollment[];
  resources?: Resource[];
  reviews?: Review[];
}

export interface Lesson {
  id: string;
  title: string;
  videoUrl: string;
  duration: number;
  order: number;
  description?: string | null;
  content?: string | null;
  courseId: string;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;

  // Relations
  course?: Course;
  progress?: Progress[];
}

export interface Resource {
  id: string;
  title: string;
  type: string; // e.g., "document", "link", "file"
  url: string;
  size?: number | null;
  courseId: string;
  createdAt: Date;

  // Relation
  course?: Course;
}

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  progress: number;
  completedLessons: string[];
  amountPaid: number;
  enrolledAt: Date;
  lastAccessedAt: Date;
  updatedAt: Date;

  // Relations
  user?: User;
  course?: Course;
}

export interface Review {
  id: string;
  rating: number;
  comment?: string | null;
  userId: string;
  courseId: string;
  createdAt: Date;
  updatedAt: Date;

  // Relations
  user?: User;
  course?: Course;
}

export interface Progress {
  id: string;
  completed: boolean;
  watchedTime: number;
  lastWatched?: Date | null;
  notes?: string | null;
  createdAt: Date;
  updatedAt: Date;

  userId: string;
  lessonId: string;
  courseId: string;

  user?: User;
  lesson?: Lesson;
  course?: Course;
}

export interface Certificate {
  id: string;
  certificateId: string;
  userId: string;
  courseId: string;
  issuedAt: Date;
  downloadUrl?: string | null;
  expiresAt?: Date | null;

  user?: User;
  course?: Course;
}

export interface InstructorProfile {
  id: string;
  userId: string;
  bio?: string | null;
  expertise: string[];
  socialLinks?: any; // Json in Prisma
  createdAt: Date;
  updatedAt: Date;

  user?: User;
}
