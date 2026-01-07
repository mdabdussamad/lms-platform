// types/course.ts
export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  price: number;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  language: string;
  published: boolean;
  featured?: boolean;
  averageRating?: number;
  totalRatings?: number;
  enrolledStudents?: number;
  totalDuration?: number;
  totalLessons?: number;
  prerequisites?: string[];
  objectives?: string[];
  certificate?: boolean;
  archived?: boolean;
  
  // Instructor information
  instructorId: string;
  instructor?: {
    id: string;
    name: string;
    image?: string | null;
    bio?: string | null;
  };
  
  // Course content
  lessons?: Lesson[];
  enrollments?: Enrollment[];
  reviews?: Review[];
  
  // Timestamps
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface Lesson {
  id: string;
  title: string;
  description?: string;
  content?: string;
  videoUrl: string;
  duration: number;
  order: number;
  published: boolean;
  courseId: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  progress: number;
  completedLessons: string[];
  enrolledAt: Date | string;
  lastAccessedAt?: Date | string;
  updatedAt?: Date | string;
  user?: {
    id: string;
    name: string;
    email: string;
    image?: string;
  };
  course?: Course;
}

export interface Review {
  id: string;
  rating: number;
  comment?: string;
  userId: string;
  courseId: string;
  createdAt: Date | string;
  updatedAt?: Date | string;
  user?: {
    id: string;
    name: string;
    image?: string;
  };
}

export interface Resource {
  id: string;
  title: string;
  type: string;
  url: string;
  size?: number;
  courseId: string;
  createdAt: Date | string;
}

export interface Certificate {
  id: string;
  certificateId: string;
  userId: string;
  courseId: string;
  issuedAt: Date | string;
  downloadUrl?: string;
  expiresAt?: Date | string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
  course?: Course;
}

// Course filter types
export interface CourseFilters {
  category?: string;
  level?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  instructorId?: string;
  published?: boolean;
}

export interface CourseSortOptions {
  field: 'createdAt' | 'price' | 'averageRating' | 'enrolledStudents' | 'totalDuration';
  order: 'asc' | 'desc';
}

// Course creation/update types
export interface CourseInput {
  title: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  language?: string;
  prerequisites?: string[];
  objectives?: string[];
  published?: boolean;
  featured?: boolean;
}

export interface LessonInput {
  title: string;
  description?: string;
  content?: string;
  videoUrl: string;
  duration: number;
  order?: number;
  published?: boolean;
}

// API response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    hasMore?: boolean;
  };
}

export interface PaginatedCourses {
  courses: Course[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}