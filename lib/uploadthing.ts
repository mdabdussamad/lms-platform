import { createUploadthing, type FileRouter } from "uploadthing/next";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { z } from "zod";

const f = createUploadthing();

// Helper to get user ID from session
const getUser = async () => {
  const session = await getServerSession(authOptions);
  return session?.user;
};

// IMPORTANT: UploadThing only allows specific file size values
// Allowed values: "1B", "1KB", "1MB", "1GB", "2B", "2KB", "2MB", "2GB", 
// "4B", "4KB", "4MB", "4GB", "8B", "8KB", "8MB", "8GB", "16B", "16KB", 
// "16MB", "16GB", "32B", "32KB", "32MB", "32GB", "64B", "64KB", "64MB", 
// "64GB", "128B", "128KB", "128MB", "128GB", "256B", "256KB", "256MB", 
// "256GB", "512B", "512KB", "512MB", "512GB"

// File size limits - using UploadThing's allowed values
const FILE_SIZE = {
  // For images
  SMALL: "4MB" as const, // Use 4MB instead of arbitrary 4MB
  MEDIUM: "8MB" as const, // For slightly larger images
  LARGE: "16MB" as const, // For very high quality images
  
  // For videos - use allowed values
  VIDEO_SMALL: "64MB" as const,  // Use 64MB instead of 100MB
  VIDEO_MEDIUM: "128MB" as const, // For medium videos
  VIDEO_LARGE: "256MB" as const, // For larger videos
  
  // For documents
  PDF: "16MB" as const, // Use 16MB instead of 10MB
  DOCUMENT: "8MB" as const, // Use 8MB instead of 5MB
  
  // For zip files
  ZIP: "64MB" as const, // Use 64MB instead of 50MB
};

// Metadata schemas
const imageMetadataSchema = z.object({
  courseId: z.string().optional(),
  lessonId: z.string().optional(),
  type: z.enum(["thumbnail", "banner", "avatar", "content"]).default("content"),
}).optional();

const videoMetadataSchema = z.object({
  courseId: z.string(),
  lessonId: z.string(),
  duration: z.number().optional(),
});

const documentMetadataSchema = z.object({
  courseId: z.string(),
  lessonId: z.string().optional(),
  type: z.enum(["pdf", "doc", "ppt", "assignment"]),
});

const assignmentMetadataSchema = z.object({
  assignmentId: z.string(),
  courseId: z.string(),
  lessonId: z.string(),
});

// Our FileRouter for the app
export const ourFileRouter = {
  // Course image uploader
  courseImageUploader: f({
    image: {
      maxFileSize: FILE_SIZE.SMALL, // 4MB
      maxFileCount: 1,
    },
  })
    .input(z.object({ metadata: imageMetadataSchema }))
    .middleware(async ({ input }) => {
      const user = await getUser();
      if (!user) throw new Error("Unauthorized");
      
      return {
        userId: user.id,
        courseId: input.metadata?.courseId,
        type: input.metadata?.type || "content",
      };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("Course image uploaded:", { metadata, file });
      
      return {
        uploadedBy: metadata.userId,
        courseId: metadata.courseId,
        imageType: metadata.type,
        fileName: file.name,
        fileSize: file.size,
        fileUrl: file.url,
      };
    }),

  // High quality image uploader (for banners, etc.)
  highQualityImageUploader: f({
    image: {
      maxFileSize: FILE_SIZE.LARGE, // 16MB
      maxFileCount: 1,
    },
  })
    .input(z.object({ metadata: imageMetadataSchema }))
    .middleware(async ({ input }) => {
      const user = await getUser();
      if (!user) throw new Error("Unauthorized");
      
      return {
        userId: user.id,
        courseId: input.metadata?.courseId,
        type: input.metadata?.type || "content",
      };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("High quality image uploaded:", { metadata, file });
      
      return {
        uploadedBy: metadata.userId,
        courseId: metadata.courseId,
        imageType: metadata.type,
        fileName: file.name,
        fileSize: file.size,
        fileUrl: file.url,
      };
    }),

  // Lesson video upload - using 64MB max
  lessonVideoUploader: f({
    video: {
      maxFileSize: FILE_SIZE.VIDEO_SMALL, // 64MB
      maxFileCount: 1,
    },
  })
    .input(z.object({ metadata: videoMetadataSchema }))
    .middleware(async ({ input }) => {
      const user = await getUser();
      if (!user) throw new Error("Unauthorized");
      
      return {
        userId: user.id,
        courseId: input.metadata.courseId,
        lessonId: input.metadata.lessonId,
        duration: input.metadata.duration,
      };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("Lesson video uploaded:", { metadata, file });
      
      return {
        uploadedBy: metadata.userId,
        courseId: metadata.courseId,
        lessonId: metadata.lessonId,
        fileName: file.name,
        fileSize: file.size,
        fileUrl: file.url,
        duration: metadata.duration,
      };
    }),

  // Large video upload - 128MB for bigger videos
  largeVideoUploader: f({
    video: {
      maxFileSize: FILE_SIZE.VIDEO_MEDIUM, // 128MB
      maxFileCount: 1,
    },
  })
    .input(z.object({ metadata: videoMetadataSchema }))
    .middleware(async ({ input }) => {
      const user = await getUser();
      if (!user) throw new Error("Unauthorized");
      
      return {
        userId: user.id,
        courseId: input.metadata.courseId,
        lessonId: input.metadata.lessonId,
        duration: input.metadata.duration,
      };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("Large video uploaded:", { metadata, file });
      
      return {
        uploadedBy: metadata.userId,
        courseId: metadata.courseId,
        lessonId: metadata.lessonId,
        fileName: file.name,
        fileSize: file.size,
        fileUrl: file.url,
        duration: metadata.duration,
      };
    }),

  // Course materials/document upload
  courseMaterialUploader: f({
    pdf: {
      maxFileSize: FILE_SIZE.PDF, // 16MB
      maxFileCount: 5,
    },
    "application/msword": {
      maxFileSize: FILE_SIZE.DOCUMENT, // 8MB
      maxFileCount: 5,
    },
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": {
      maxFileSize: FILE_SIZE.DOCUMENT, // 8MB
      maxFileCount: 5,
    },
    "application/vnd.ms-powerpoint": {
      maxFileSize: FILE_SIZE.DOCUMENT, // 8MB
      maxFileCount: 5,
    },
    "application/vnd.openxmlformats-officedocument.presentationml.presentation": {
      maxFileSize: FILE_SIZE.DOCUMENT, // 8MB
      maxFileCount: 5,
    },
  })
    .input(z.object({ metadata: documentMetadataSchema }))
    .middleware(async ({ input }) => {
      const user = await getUser();
      if (!user) throw new Error("Unauthorized");
      
      return {
        userId: user.id,
        courseId: input.metadata.courseId,
        lessonId: input.metadata.lessonId,
        type: input.metadata.type,
      };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("Course material uploaded:", { metadata, file });
      
      return {
        uploadedBy: metadata.userId,
        courseId: metadata.courseId,
        lessonId: metadata.lessonId,
        materialType: metadata.type,
        fileName: file.name,
        fileSize: file.size,
        fileUrl: file.url,
        fileType: file.type,
      };
    }),

  // Profile picture upload
  profilePictureUploader: f({
    image: {
      maxFileSize: FILE_SIZE.SMALL, // 4MB
      maxFileCount: 1,
    },
  })
    .middleware(async () => {
      const user = await getUser();
      if (!user) throw new Error("Unauthorized");
      
      return {
        userId: user.id,
      };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("Profile picture uploaded:", { metadata, file });
      
      return {
        userId: metadata.userId,
        fileName: file.name,
        fileSize: file.size,
        fileUrl: file.url,
        uploadedAt: new Date().toISOString(),
      };
    }),

  // Assignment submission upload
  assignmentUploader: f({
    pdf: {
      maxFileSize: FILE_SIZE.PDF, // 16MB
    },
    "application/msword": {
      maxFileSize: FILE_SIZE.DOCUMENT, // 8MB
    },
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": {
      maxFileSize: FILE_SIZE.DOCUMENT, // 8MB
    },
    "application/zip": {
      maxFileSize: FILE_SIZE.ZIP, // 64MB
    },
  })
    .input(z.object({ metadata: assignmentMetadataSchema }))
    .middleware(async ({ input }) => {
      const user = await getUser();
      if (!user) throw new Error("Unauthorized");
      
      return {
        userId: user.id,
        assignmentId: input.metadata.assignmentId,
        courseId: input.metadata.courseId,
        lessonId: input.metadata.lessonId,
        submittedAt: new Date().toISOString(),
      };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("Assignment submitted:", { metadata, file });
      
      return {
        userId: metadata.userId,
        assignmentId: metadata.assignmentId,
        courseId: metadata.courseId,
        lessonId: metadata.lessonId,
        fileName: file.name,
        fileSize: file.size,
        fileUrl: file.url,
        fileType: file.type,
        submittedAt: metadata.submittedAt,
      };
    }),

  // General file uploader for any file type
  generalUploader: f({
    blob: {
      maxFileSize: FILE_SIZE.ZIP, // 64MB
      maxFileCount: 10,
    },
  })
    .input(z.object({
      metadata: z.object({
        category: z.string().optional(),
        tags: z.array(z.string()).optional(),
      }).optional(),
    }))
    .middleware(async ({ input }) => {
      const user = await getUser();
      if (!user) throw new Error("Unauthorized");
      
      return {
        userId: user.id,
        category: input.metadata?.category,
        tags: input.metadata?.tags,
      };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("General file uploaded:", { metadata, file });
      
      return {
        userId: metadata.userId,
        fileName: file.name,
        fileSize: file.size,
        fileUrl: file.url,
        fileType: file.type,
        category: metadata.category,
        tags: metadata.tags,
      };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;