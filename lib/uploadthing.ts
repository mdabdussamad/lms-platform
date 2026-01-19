// lib/uploadthing.ts
import { createUploadthing, type FileRouter } from "uploadthing/next";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { z } from "zod";

const f = createUploadthing();

// Helper to get authenticated user
const getUser = async () => {
  const session = await getServerSession(authOptions);
  return session?.user;
};

// File size limits (using UploadThing allowed values)
const FILE_SIZE = {
  IMAGE: "4MB" as const, // For thumbnails & banners
  VIDEO: "64MB" as const, // For lesson videos
  PDF: "16MB" as const,
  DOCUMENT: "8MB" as const,
  ZIP: "64MB" as const,
};

// Optional metadata for images (banner, thumbnail)
const imageMetadataSchema = z
  .object({
    courseId: z.string().optional(),
    type: z.enum(["thumbnail", "banner"]).default("thumbnail"),
  })
  .optional();

// Required metadata for videos
const videoMetadataSchema = z.object({
  courseId: z.string(),
  lessonId: z.string(),
});

// Required metadata for assignment submissions
const assignmentMetadataSchema = z.object({
  assignmentId: z.string(),
  courseId: z.string(),
  lessonId: z.string(),
});

export const ourFileRouter = {
  // 1. Course images (banner & thumbnail) — used in course creation
  courseImageUploader: f({
    image: {
      maxFileSize: FILE_SIZE.IMAGE,
      maxFileCount: 1,
    },
  })
    .input(z.object({ metadata: imageMetadataSchema }).optional())
    .middleware(async ({ input }) => {
      const user = await getUser();
      if (!user) throw new Error("Unauthorized");

      return {
        userId: user.id,
        courseId: input?.metadata?.courseId,
        type: input?.metadata?.type || "thumbnail",
      };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("Course image uploaded:", file.ufsUrl, metadata);

      return {
        url: file.ufsUrl,
        uploadedBy: metadata.userId,
        courseId: metadata.courseId,
        type: metadata.type,
      };
    }),

  // 2. Lesson videos — used when adding video lessons
  lessonVideoUploader: f({
    video: {
      maxFileSize: FILE_SIZE.VIDEO,
      maxFileCount: 1,
    },
  })
    .input(z.object({ metadata: videoMetadataSchema }).optional())
    .middleware(async ({ input }) => {
      const user = await getUser();
      if (!user) throw new Error("Unauthorized");

      return {
        userId: user.id,
        courseId: input?.metadata.courseId,
        lessonId: input?.metadata.lessonId,
      };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("Lesson video uploaded:", file.ufsUrl);

      return {
        url: file.ufsUrl,
        uploadedBy: metadata.userId,
        courseId: metadata.courseId,
        lessonId: metadata.lessonId,
      };
    }),

  // 3. Student assignment submission
  assignmentUploader: f({
    pdf: { maxFileSize: FILE_SIZE.PDF },
    "application/msword": { maxFileSize: FILE_SIZE.DOCUMENT },
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": {
      maxFileSize: FILE_SIZE.DOCUMENT,
    },
    "application/zip": { maxFileSize: FILE_SIZE.ZIP },
  })
    .input(z.object({ metadata: assignmentMetadataSchema }).optional())
    .middleware(async ({ input }) => {
      const user = await getUser();
      if (!user) throw new Error("Unauthorized");

      return {
        userId: user.id,
        assignmentId: input?.metadata?.assignmentId,
        courseId: input?.metadata?.courseId,
        lessonId: input?.metadata?.lessonId,
      };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("Assignment submitted:", file.ufsUrl);

      return {
        url: file.ufsUrl,
        uploadedBy: metadata.userId,
        assignmentId: metadata.assignmentId,
        courseId: metadata.courseId,
        lessonId: metadata.lessonId,
      };
    }),

  // Add this route BEFORE profilePictureUploader
  courseMaterialUploader: f({
    pdf: { maxFileSize: FILE_SIZE.PDF },
    "application/msword": { maxFileSize: FILE_SIZE.DOCUMENT },
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": {
      maxFileSize: FILE_SIZE.DOCUMENT,
    },
    "application/vnd.openxmlformats-officedocument.presentationml.presentation": {
      maxFileSize: FILE_SIZE.DOCUMENT,
    },
    "application/zip": { maxFileSize: FILE_SIZE.ZIP },
  })
    .input(
      z
        .object({
          metadata: z
            .object({
              courseId: z.string(),
              lessonId: z.string().optional(),
            })
            .optional(),
        })
        .optional(),
    )
    .middleware(async ({ input }) => {
      const user = await getUser();
      if (!user) throw new Error("Unauthorized");

      return {
        userId: user.id,
        courseId: input?.metadata?.courseId,
        lessonId: input?.metadata?.lessonId,
      };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("Course material uploaded:", file.ufsUrl);
      return {
        url: file.ufsUrl,
        uploadedBy: metadata.userId,
        courseId: metadata.courseId,
      };
    }),

  profilePictureUploader: f({
    image: {
      maxFileSize: "4MB",
      maxFileCount: 1,
    },
  })
    .middleware(async () => {
      const user = await getUser();
      if (!user) throw new Error("Unauthorized");

      return { userId: user.id };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("Profile picture uploaded:", file.ufsUrl);

      // Optional: Save to user record via API route
      return { url: file.ufsUrl };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
