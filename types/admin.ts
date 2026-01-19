// types/admin.ts
export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "STUDENT" | "INSTRUCTOR" | "ADMIN";
  image: string | null;
  createdAt: Date;
  _count: {
    courses: number;
    enrollments: number;
  };
}

export interface AdminCourse {
  id: string;
  title: string;
  category: string;
  price: number;
  published: boolean;
  featured: boolean;
  thumbnail: string;
  createdAt: Date;
  instructor: {
    name: string;
    image: string | null;
  };
  _count: {
    enrollments: number;
    lessons: number;
  };
}

export interface AdminStats {
  totalUsers: number;
  totalCourses: number;
  totalRevenue: number;
  totalEnrollments: number;
}
