// lib/validation.ts
import { z, ZodError } from "zod";

export const courseSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title must be less than 100 characters"),
  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(2000, "Description must be less than 2000 characters"),
  price: z.number().min(0, "Price cannot be negative").max(10000, "Price cannot exceed $10,000"),
  category: z.string().min(1, "Category is required"),
  thumbnail: z.string().url("Must be a valid URL"),
  level: z.enum(["beginner", "intermediate", "advanced"]).optional(),
  language: z.string().default("English"),
  prerequisites: z.array(z.string()).default([]),
  objectives: z.array(z.string()).default([]),
  published: z.boolean().default(false),
  featured: z.boolean().default(false),
});

// Create a CourseInput interface using Zod's inference
export type CourseInput = z.infer<typeof courseSchema>;

// Or create the exact interface you provided using Zod types
export const courseInputSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title must be less than 100 characters"),
  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(2000, "Description must be less than 2000 characters"),
  price: z.number().min(0, "Price cannot be negative").max(10000, "Price cannot exceed $10,000"),
  category: z.string().min(1, "Category is required"),
  thumbnail: z.string().url("Must be a valid URL"),
  level: z.enum(["beginner", "intermediate", "advanced"]).optional(),
  language: z.string().optional(),
  prerequisites: z.array(z.string()).optional(),
  objectives: z.array(z.string()).optional(),
});

// If you want the interface to match exactly what you provided:
export type CourseInputInterface = z.infer<typeof courseInputSchema>;

// The rest of your schemas remain the same
export const lessonSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(200, "Title must be less than 200 characters"),
  description: z.string().max(1000).optional(),
  content: z.string().optional(),
  videoUrl: z.string().url("Must be a valid URL"),
  duration: z
    .number()
    .min(1, "Duration must be at least 1 minute")
    .max(480, "Duration cannot exceed 8 hours"),
  order: z.number().min(0).optional(),
  published: z.boolean().optional().default(false),
  resources: z
    .array(
      z.object({
        title: z.string(),
        type: z.enum(["document", "link", "file"]),
        url: z.string().url(),
      }),
    )
    .optional(),
});

export type LessonInput = z.infer<typeof lessonSchema>;

export const userSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters"),
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100, "Password is too long")
    .optional(),
  role: z.enum(["STUDENT", "INSTRUCTOR", "ADMIN"]),
  bio: z.string().max(500).optional(),
  image: z.string().url().optional(),
});

// Type inference for all schemas
export type UserInput = z.infer<typeof userSchema>;

// Validation middleware
export async function validateRequest<T>(schema: z.ZodSchema<T>, data: unknown): Promise<T> {
  try {
    return await schema.parseAsync(data);
  } catch (error) {
    if (error instanceof ZodError) {
      throw new Error(
        `Validation failed: ${error.issues
          .map((e) => `${e.path.join(".")}: ${e.message}`)
          .join(", ")}`,
      );
    }
    throw error;
  }
}

// Specific validation functions
export const validateCourse = (data: unknown) => validateRequest(courseSchema, data);
export const validateLesson = (data: unknown) => validateRequest(lessonSchema, data);
export const validateUser = (data: unknown) => validateRequest(userSchema, data);
export const validateCourseInput = (data: unknown) => validateRequest(courseInputSchema, data);
