# 📦 AI Project Export

## 📁 Folder Structure

```
├── .env.example
├── .env.sentry-build-plugin
├── .github
│   └── workflows
│       └── deploy.yml
├── .prettierignore
├── .prettierrc
├── README.md
├── app
│   ├── (app)
│   │   ├── courses
│   │   │   ├── [courseId]
│   │   │   │   ├── lessons
│   │   │   │   │   └── [lessonId]
│   │   │   │   │       └── assignment
│   │   │   │   │           └── page.tsx
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── instructor
│   │   │   └── testimonials
│   │   │       └── page.tsx
│   │   ├── layout.tsx
│   │   ├── learn
│   │   │   └── [courseId]
│   │   │       └── page.tsx
│   │   ├── page.tsx
│   │   ├── payment
│   │   │   └── success
│   │   │       └── page.tsx
│   │   └── profile
│   │       └── page.tsx
│   ├── (auth)
│   │   ├── forgot-password
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   ├── login
│   │   │   └── page.tsx
│   │   ├── register
│   │   │   └── page.tsx
│   │   └── reset-password
│   │       └── page.tsx
│   ├── (dashboard)
│   │   ├── admin
│   │   │   ├── courses
│   │   │   │   └── page.tsx
│   │   │   ├── page.tsx
│   │   │   └── users
│   │   │       └── page.tsx
│   │   ├── dashboard
│   │   │   └── page.tsx
│   │   ├── instructor
│   │   │   ├── analytics
│   │   │   │   └── page.tsx
│   │   │   ├── courses
│   │   │   │   ├── [courseId]
│   │   │   │   │   ├── earnings
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── edit
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── lessons
│   │   │   │   │   │   ├── [lessonId]
│   │   │   │   │   │   │   ├── edit
│   │   │   │   │   │   │   │   └── page.tsx
│   │   │   │   │   │   │   └── page.tsx
│   │   │   │   │   │   ├── create
│   │   │   │   │   │   │   └── page.tsx
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── create
│   │   │   │   │   └── page.tsx
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   └── student
│   │       └── page.tsx
│   ├── about
│   │   └── page.tsx
│   ├── api
│   │   ├── admin
│   │   │   ├── courses
│   │   │   │   └── [courseId]
│   │   │   │       ├── publish
│   │   │   │       │   └── route.ts
│   │   │   │       └── route.ts
│   │   │   ├── stats
│   │   │   │   └── route.ts
│   │   │   └── users
│   │   │       ├── [userId]
│   │   │       │   └── route.ts
│   │   │       ├── role
│   │   │       │   └── route.ts
│   │   │       └── route.ts
│   │   ├── ai
│   │   │   └── tutor
│   │   │       └── route.ts
│   │   ├── auth
│   │   │   ├── [...nextauth]
│   │   │   │   └── route.ts
│   │   │   ├── forgot-password
│   │   │   │   └── route.ts
│   │   │   ├── register
│   │   │   │   └── route.ts
│   │   │   ├── reset-password
│   │   │   │   └── route.ts
│   │   │   └── verify-email
│   │   │       └── route.ts
│   │   ├── certificate
│   │   │   └── generate
│   │   │       └── route.ts
│   │   ├── chat
│   │   │   └── route.ts
│   │   ├── courses
│   │   │   ├── [courseId]
│   │   │   │   ├── enroll
│   │   │   │   │   └── route.ts
│   │   │   │   ├── lessons
│   │   │   │   │   ├── [lessonId]
│   │   │   │   │   │   └── route.ts
│   │   │   │   │   ├── reorder
│   │   │   │   │   │   └── route.ts
│   │   │   │   │   └── route.ts
│   │   │   │   └── route.ts
│   │   │   ├── detail
│   │   │   │   └── [courseId]
│   │   │   │       └── route.ts
│   │   │   ├── home
│   │   │   │   └── route.ts
│   │   │   └── route.ts
│   │   ├── enrollments
│   │   │   ├── progress
│   │   │   │   ├── route.ts
│   │   │   │   └── stats
│   │   │   │       └── route.ts
│   │   │   └── route.ts
│   │   ├── health
│   │   │   └── route.ts
│   │   ├── instructor
│   │   │   ├── analytics
│   │   │   │   └── route.ts
│   │   │   └── courses
│   │   │       ├── [id]
│   │   │       │   └── route.ts
│   │   │       └── route.ts
│   │   ├── notifications
│   │   │   ├── [id]
│   │   │   │   └── read
│   │   │   │       └── route.ts
│   │   │   ├── create
│   │   │   │   └── route.ts
│   │   │   ├── read-all
│   │   │   │   └── route.ts
│   │   │   ├── route.ts
│   │   │   └── sse
│   │   │       └── route.ts
│   │   ├── profile
│   │   │   └── route.ts
│   │   ├── pusher
│   │   │   └── auth
│   │   │       └── route.ts
│   │   ├── sentry-example-api
│   │   │   └── route.ts
│   │   ├── stripe
│   │   │   ├── checkout
│   │   │   │   └── route.ts
│   │   │   └── webhook
│   │   │       └── route.ts
│   │   ├── test-notification
│   │   │   └── route.ts
│   │   ├── testimonials
│   │   │   └── route.ts
│   │   └── uploadthing
│   │       └── route.ts
│   ├── contact
│   │   ├── MapComponent.tsx
│   │   └── page.tsx
│   ├── error.tsx
│   ├── global-error.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   ├── providers.tsx
│   ├── robots.ts
│   ├── sentry-example-page
│   │   └── page.tsx
│   └── sitemap.ts
├── components
│   ├── ErrorBoundary.tsx
│   ├── admin
│   │   ├── AdminDashboard.tsx
│   │   ├── CoursesTable.tsx
│   │   ├── PendingCoursesCard.tsx
│   │   ├── RevenueChart.tsx
│   │   ├── TopCoursesTable.tsx
│   │   ├── UsersTable.tsx
│   │   ├── bulk-actions.tsx
│   │   └── signin-form.tsx
│   ├── auth
│   │   ├── ForgotPasswordForm.tsx
│   │   ├── LoginForm.tsx
│   │   ├── RegisterForm.tsx
│   │   ├── ResetPasswordForm.tsx
│   │   └── RoleGuard.tsx
│   ├── chat
│   │   └── ChatRoom.tsx
│   ├── common
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Navbar.tsx
│   │   └── RoleGuard.tsx
│   ├── courses
│   │   ├── BuyCourseButton.tsx
│   │   ├── FeaturedCourses.tsx
│   │   ├── advanced-search.tsx
│   │   ├── course-card.tsx
│   │   ├── course-curriculum.tsx
│   │   ├── course-form.tsx
│   │   ├── course-header.tsx
│   │   ├── course-sidebar.tsx
│   │   ├── courses-sort-select.tsx
│   │   ├── enroll-button.tsx
│   │   ├── instructor
│   │   │   ├── BasicInfoStep.tsx
│   │   │   ├── CurriculumStep.tsx
│   │   │   ├── PricingStep.tsx
│   │   │   └── PublishStep.tsx
│   │   ├── instructor-card.tsx
│   │   ├── lesson-ai-tutor.tsx
│   │   └── lesson-player.tsx
│   ├── dashboard
│   │   ├── DashboardLayout.tsx
│   │   ├── Sidebar.tsx
│   │   ├── StatCard.tsx
│   │   └── TopCoursesTable.tsx
│   ├── instructor
│   │   ├── BasicInfoStep.tsx
│   │   ├── CurriculumStep.tsx
│   │   ├── EditCourseForm.tsx
│   │   ├── EditLessonForm.tsx
│   │   ├── InstructorEarnings.tsx
│   │   ├── PricingStep.tsx
│   │   ├── PublishStep.tsx
│   │   └── Testimonials.tsx
│   ├── layout
│   │   ├── NotificationBell.tsx
│   │   ├── dashboard-layout.tsx
│   │   └── sidebar.tsx
│   ├── learn
│   │   ├── LearningLayout.tsx
│   │   ├── LessonPlayer.tsx
│   │   ├── ProgressBar.tsx
│   │   └── QuizComponent.tsx
│   ├── notifications
│   │   └── NotificationBell.tsx
│   ├── payment
│   │   └── PaymentSuccessContent.tsx
│   ├── providers
│   │   └── store-provider.tsx
│   ├── theme-provider.tsx
│   ├── theme-toggle.tsx
│   ├── ui
│   │   ├── alert.tsx
│   │   ├── avatar.tsx
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── checkbox.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── form.tsx
│   │   ├── icons.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── popover.tsx
│   │   ├── progress.tsx
│   │   ├── radio-group.tsx
│   │   ├── scroll-area.tsx
│   │   ├── select.tsx
│   │   ├── sheet.tsx
│   │   ├── skeleton.tsx
│   │   ├── slider.tsx
│   │   ├── sonner.tsx
│   │   ├── switch.tsx
│   │   ├── table.tsx
│   │   ├── tabs.tsx
│   │   ├── textarea.tsx
│   │   └── toast.tsx
│   ├── upload
│   │   ├── AssignmentUpload.tsx
│   │   ├── CourseBannerUpload.tsx
│   │   ├── CourseMaterialUpload.tsx
│   │   ├── CourseThumbnailUpload.tsx
│   │   ├── LessonVideoUpload.tsx
│   │   └── file-upload.tsx
│   └── user
│       └── ProfilePictureUpload.tsx
├── components.json
├── docs
│   └── PRODUCTION_DEPLOYMENT_CHECKLIST.md
├── eslint.config.mjs
├── features
│   ├── auth
│   │   └── authSlice.ts
│   ├── courses
│   │   └── courseSlice.ts
│   ├── enrollments
│   │   └── enrollmentSlice.ts
│   └── ui
│       ├── uiSlice.ts
│       └── uiThunks.ts
├── hooks
│   ├── use-toast.ts
│   ├── useAppSelector.ts
│   ├── useUpload.ts
│   └── useUploadThing.ts
├── instrumentation-client.ts
├── instrumentation.ts
├── jest.config.js
├── lib
│   ├── api-handler.ts
│   ├── api-response.ts
│   ├── auth.ts
│   ├── constants.ts
│   ├── email.ts
│   ├── env.ts
│   ├── file-utils.ts
│   ├── logger.ts
│   ├── notifications.ts
│   ├── persistStorage.ts
│   ├── prisma.ts
│   ├── uploadthing-components.ts
│   ├── uploadthing.ts
│   ├── utils.ts
│   ├── validation.ts
│   └── verify-role.ts
├── logs
│   ├── audit.log
│   ├── combined.log
│   └── error.log
├── next-env.d.ts
├── next.config.mjs
├── package.json
├── postcss.config.js
├── prisma
│   ├── schema.prisma
│   └── seed.ts
├── providers
│   └── UploadThingProvider.tsx
├── proxy.ts
├── public
│   ├── manifest.json
│   └── sw.js
├── scripts
│   └── fix-categories.ts
├── sentry.client.config.ts
├── sentry.edge.config.ts
├── sentry.server.config.ts
├── store
│   └── store.ts
├── tailwind.config.ts
├── tests
│   └── components
│       └── Navbar.test.tsx
├── tsconfig.json
├── types
│   ├── admin.ts
│   ├── course.ts
│   ├── css.d.ts
│   ├── index.ts
│   ├── next-auth.d.ts
│   └── uploadthing.ts
└── vercel.json
```

## 🔄 Changes Since Last Export
- Added: 244
- Modified: 0
- Removed: 0

## 🌱 Git Info
- Branch: main
- Commit: 20e6e40

## 🤖 AI Instructions


You are a senior software engineer.

Tasks:
- Explain architecture and flow
- Review code quality and best practices

## 📄 .env.example
```example
DATABASE_URL="postgresql://user:password@host:5432/db?sslmode=require"
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="your-secret-key"
GOOGLE_CLIENT_ID="your-google-id"
GOOGLE_CLIENT_SECRET="your-google-secret"
STRIPE_SECRET_KEY="your-stripe-secret"
STRIPE_WEBHOOK_SECRET="your-stripe-webhook-secret"
UPLOADTHING_SECRET="your-uploadthing-secret"
UPLOADTHING_APP_ID="your-uploadthing-app-id"
NEXT_PUBLIC_SENTRY_DSN="your-sentry-dsn"
SENTRY_ORG="your-sentry-org"
SENTRY_PROJECT="lms-platform"
SENTRY_AUTH_TOKEN="your-sentry-token"
```

## 📄 .env.sentry-build-plugin
```sentry-build-plugin
# DO NOT commit this file to your repository!
# The SENTRY_AUTH_TOKEN variable is picked up by the Sentry Build Plugin.
# It's used for authentication when uploading source maps.
# You can also set this env variable in your own `.env` files and remove this file.
SENTRY_AUTH_TOKEN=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
```

## 📄 .github\workflows\deploy.yml
```yaml
name: Deploy to Vercel

on:
  push:
    branches:
      - main
  pull_request:
    branches:
      - main

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
      - name: Install dependencies
        run: npm ci
      - name: Build
        run: npm run build
      - name: Test
        run: npm test --if-present

  deploy:
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    needs: build
    steps:
      - uses: actions/checkout@v4
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          scope: ${{ secrets.VERCEL_ORG_ID }}
```

## 📄 .prettierignore
```prettierignore
# Dependencies
node_modules/

# Next.js build output
.next/
out/

# Prisma
/prisma/migrations/

# Build outputs
dist/
build/
coverage/

# Generated files
*.log
.env*.local
```

## 📄 .prettierrc
```prettierrc
{
  "semi": true,
  "singleQuote": false,
  "trailingComma": "all",
  "tabWidth": 2,
  "printWidth": 100
}
```

## 📄 app\(app)\courses\page.tsx
```tsx
// app/(app)/courses/page.tsx
import { prisma } from "@/lib/prisma";
import CourseCard from "@/components/courses/course-card"; // adjust path if needed

export default async function CoursesPage() {
  const courses = await prisma.course.findMany({
    where: { published: true },
    include: {
      instructor: {
        select: {
          id: true,
          name: true,
          image: true,
        },
      },
      lessons: {
        select: {
          duration: true,
        },
      },
      _count: {
        select: {
          lessons: true,
          enrollments: true,
          reviews: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  // Transform courses to match CourseCard expected type (make name non-nullable)
  const formattedCourses = courses.map((course) => ({
    ...course,
    thumbnail: course.thumbnail ?? "/placeholder-course.jpg", // fallback for null
    instructor: course.instructor
      ? {
          ...course.instructor,
          name: course.instructor.name ?? "Unknown Instructor", // ← fix null name
        }
      : null,
  }));

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Explore Our Courses</h1>

      {formattedCourses.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl text-muted-foreground">No courses available yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {formattedCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={{
                ...course,
                // Ensure name is always string (non-null)
                instructor: course.instructor || null,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
```

## 📄 app\(app)\courses\[courseId]\lessons\[lessonId]\assignment\page.tsx
```tsx
// app/courses/[courseId]/lessons/[lessonId]/assignment/page.tsx
"use client";

import { useState } from "react";
import { AssignmentUpload } from "@/components/upload/AssignmentUpload";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppDispatch } from "@/hooks/useAppSelector";
import { showSuccess, showError } from "@/features/ui/uiSlice";

export default function AssignmentPage({
  params,
}: {
  params: { courseId: string; lessonId: string };
}) {
  const dispatch = useAppDispatch();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submission, setSubmission] = useState({
    assignmentId: "assg-123", // This would come from props/API
    files: [] as string[],
    comment: "",
  });

  const handleFileUpload = (url: string, fileName: string) => {
    setSubmission((prev) => ({
      ...prev,
      files: [...prev.files, url],
    }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/assignments/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          assignmentId: submission.assignmentId,
          courseId: params.courseId,
          lessonId: params.lessonId,
          files: submission.files,
          comment: submission.comment,
        }),
      });

      if (!response.ok) throw new Error("Submission failed");

      dispatch(showSuccess("Assignment submitted successfully!"));
      // Redirect or show confirmation
    } catch (error) {
      dispatch(showError("Failed to submit assignment"));
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container max-w-3xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Submit Assignment</CardTitle>
          <p className="text-gray-600">
            Upload your assignment files and add any comments for your instructor
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* File Upload Section */}
          <div>
            <h3 className="font-medium mb-4">Upload Files</h3>
            <p className="text-sm text-gray-500 mb-4">
              Upload your assignment files (PDF, Word, ZIP, etc.)
            </p>
            <AssignmentUpload
              assignmentId={submission.assignmentId}
              courseId={params.courseId}
              lessonId={params.lessonId}
              onUploadComplete={handleFileUpload}                      
            />
          </div>

          {/* Comments Section */}
          <div>
            <h3 className="font-medium mb-4">Additional Comments</h3>
            <Textarea
              placeholder="Add any comments or notes for your instructor..."
              value={submission.comment}
              onChange={(e) => setSubmission((prev) => ({ ...prev, comment: e.target.value }))}
              rows={4}
            />
          </div>

          {/* Submission Info */}
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-800 mb-2">Before submitting:</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>✓ Make sure all required files are uploaded</li>
              <li>✓ Check that your files are in the correct format</li>
              <li>✓ Review your submission one last time</li>
              <li>✓ Once submitted, you cannot make changes</li>
            </ul>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting || submission.files.length === 0}
              size="lg"
            >
              {isSubmitting ? "Submitting..." : "Submit Assignment"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
```

## 📄 app\(app)\courses\[courseId]\page.tsx
```tsx
// // app/courses/[courseId]/page.tsx
// import { notFound } from "next/navigation";
// import { prisma } from "@/lib/prisma";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { BookOpen, Clock, Users, DollarSign, Star, PlayCircle } from "lucide-react";
// import Link from "next/link";
// import BuyCourseButton from "@/components/courses/BuyCourseButton";
// import Image from "next/image";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// // Dynamic metadata for SEO
// export async function generateMetadata({ params }: { params: { courseId?: string } }) {
//   const course = await prisma.course.findUnique({
//     where: { id: params.courseId },
//     select: {
//       title: true,
//       description: true,
//       thumbnail: true,
//     },
//   });

//   if (!course) {
//     return {
//       title: "Course Not Found | LearnHub LMS",
//       description: "The requested course could not be found.",
//     };
//   }

//   return {
//     title: `${course.title} | LearnHub LMS`,
//     description: course.description || "Explore this course on LearnHub LMS.",
//     openGraph: {
//       title: course.title,
//       description: course.description,
//       images: course.thumbnail ? [course.thumbnail] : ["/og-default.jpg"],
//       type: "website",
//     },
//     twitter: {
//       card: "summary_large_image",
//       title: course.title,
//       description: course.description,
//       images: course.thumbnail ? [course.thumbnail] : ["/og-default.jpg"],
//     },
//   };
// }

// interface PageProps {
//   params: { courseId: string };
// }

// export default async function CourseDetailPage({ params }: PageProps) {
//   const { courseId } = params;

//   const course = await prisma.course.findFirst({
//     where: { id: courseId },
//     include: {
//       instructor: {
//         select: { id: true, name: true, image: true, bio: true },
//       },
//       lessons: {
//         orderBy: { order: "asc" },
//         select: { id: true, title: true, duration: true },
//       },
//       _count: { select: { enrollments: true, reviews: true } },
//       reviews: {
//         take: 5,
//         include: { user: { select: { name: true } } },
//         orderBy: { createdAt: "desc" },
//       },
//     },
//   });

//   if (!course || !course.published) {
//     notFound();
//   }

//   const totalDuration = course.lessons.reduce((acc, l) => acc + (l.duration || 0), 0);
//   const avgRating = course.averageRating || 4.8;

//   return (
//     <div className="container mx-auto px-4 py-12">
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
//         {/* Main Content */}
//         <div className="lg:col-span-2 space-y-8">
//           {/* Header */}
//           <div>
//             <Badge className="mb-4">{course.category}</Badge>
//             <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
//             <p className="text-xl text-muted-foreground mb-6">{course.description}</p>

//             <div className="flex items-center gap-6 text-sm text-muted-foreground">
//               <div className="flex items-center gap-2">
//                 <Users className="h-5 w-5" />
//                 <span>{course._count.enrollments} students</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <Clock className="h-5 w-5" />
//                 <span>{course.lessons.length} lessons</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <Star className="h-5 w-5 text-yellow-500" />
//                 <span>{avgRating.toFixed(1)} rating</span>
//               </div>
//             </div>
//           </div>

//           {/* Instructor Card */}
//           <Card>
//             <CardHeader>
//               <CardTitle>Instructor</CardTitle>
//             </CardHeader>
//             <CardContent className="flex items-center gap-4">
//               <Avatar className="h-16 w-16">
//                 {course.instructor?.image ? (
//                   <AvatarImage src={course.instructor.image} alt={course.instructor.name || ""} />
//                 ) : (
//                   <AvatarFallback>
//                     {course.instructor?.name?.[0] ?? "?"}
//                   </AvatarFallback>
//                 )}
//               </Avatar>
//               <div>
//                 <p className="font-semibold text-lg">
//                   {course.instructor?.name ?? "Unknown Instructor"}
//                 </p>
//                 <p className="text-sm text-muted-foreground">
//                   {course.instructor?.bio || "Expert Instructor"}
//                 </p>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Curriculum */}
//           <Card>
//             <CardHeader>
//               <CardTitle>Curriculum</CardTitle>
//               <CardDescription>
//                 {course.lessons.length} lessons • {Math.floor(totalDuration / 60)}h{" "}
//                 {totalDuration % 60}m total
//               </CardDescription>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-3">
//                 {course.lessons.map((lesson, index) => (
//                   <div
//                     key={lesson.id}
//                     className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition"
//                   >
//                     <div className="flex items-center gap-4">
//                       <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
//                         <PlayCircle className="h-5 w-5 text-primary" />
//                       </div>
//                       <div>
//                         <p className="font-medium">
//                           {index + 1}. {lesson.title}
//                         </p>
//                         <p className="text-sm text-muted-foreground">
//                           {lesson.duration} minutes
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Sidebar: Thumbnail + Actions */}
//         <div className="space-y-6">
//           {/* Thumbnail */}
//           <Card>
//             <CardContent className="p-0">
//               {course.thumbnail ? (
//                 <Image
//                   src={course.thumbnail}
//                   alt={course.title}
//                   width={800}
//                   height={450}
//                   className="w-full rounded-t-lg object-cover aspect-video"
//                   priority
//                 />
//               ) : (
//                 <div className="bg-gray-200 border-2 border-dashed rounded-t-lg w-full aspect-video flex items-center justify-center">
//                   <BookOpen className="h-20 w-20 text-gray-400" />
//                 </div>
//               )}
//             </CardContent>
//           </Card>

//           {/* Enroll Card */}
//           <Card>
//             <CardHeader>
//               <div className="text-3xl font-bold">
//                 {course.price === 0 ? "Free" : `$${course.price.toFixed(2)}`}
//               </div>
//             </CardHeader>
//             <CardContent className="space-y-4">
//               {course.price > 0 ? (
//                 <BuyCourseButton courseId={course.id} price={course.price} />
//               ) : (
//                 <Button size="lg" className="w-full" asChild>
//                   <Link href={`/learn/${courseId}`}>Start Learning Free</Link>
//                 </Button>
//               )}
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// }

// // app/courses/[courseId]/page.tsx
// import { notFound } from "next/navigation";
// import { prisma } from "@/lib/prisma";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { BookOpen, Clock, Users, Star, PlayCircle } from "lucide-react";
// import Link from "next/link";
// import BuyCourseButton from "@/components/courses/BuyCourseButton";
// import Image from "next/image";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// // Dynamic metadata for SEO (await params!)
// export async function generateMetadata({ params }: { params: Promise<{ courseId?: string }> }) {
//   const resolvedParams = await params; // ← must await in Next.js 15+
//   const courseId = resolvedParams?.courseId;

//   if (!courseId) {
//     return {
//       title: "Course Not Found | LearnHub LMS",
//       description: "The requested course could not be found.",
//     };
//   }

//   const course = await prisma.course.findFirst({
//     where: { id: courseId },
//     select: {
//       title: true,
//       description: true,
//       thumbnail: true,
//     },
//   });

//   if (!course) {
//     return {
//       title: "Course Not Found | LearnHub LMS",
//       description: "The requested course could not be found.",
//     };
//   }

//   return {
//     title: `${course.title} | LearnHub LMS`,
//     description: course.description || "Explore this course on LearnHub LMS.",
//     openGraph: {
//       title: course.title,
//       description: course.description,
//       images: course.thumbnail ? [course.thumbnail] : ["/og-default.jpg"],
//       type: "website",
//     },
//     twitter: {
//       card: "summary_large_image",
//       title: course.title,
//       description: course.description,
//       images: course.thumbnail ? [course.thumbnail] : ["/og-default.jpg"],
//     },
//   };
// }

// interface PageProps {
//   params: Promise<{ courseId: string }>; // ← params is now Promise in Next.js 15+
// }

// export default async function CourseDetailPage({ params }: PageProps) {
//   // Await params (required in Next.js 15+ server components)
//   const resolvedParams = await params;
//   // const courseId = resolvedParams.courseId;
//   const {courseId} = resolvedParams;

//   // Safety check + logging (helps debug)
//   if (!courseId) {
//     console.error("No courseId received in params:", resolvedParams);
//     notFound();
//   }

//   console.log("Loading course with ID:", courseId); // ← check your terminal

//   const course = await prisma.course.findFirst({
//     where: { id: courseId },
//     include: {
//       instructor: {
//         select: { id: true, name: true, image: true, bio: true },
//       },
//       lessons: {
//         orderBy: { order: "asc" },
//         select: { id: true, title: true, duration: true },
//       },
//       _count: { select: { enrollments: true, reviews: true } },
//       reviews: {
//         take: 5,
//         include: { user: { select: { name: true } } },
//         orderBy: { createdAt: "desc" },
//       },
//     },
//   });

//   if (!course || !course.published) {
//     notFound();
//   }

//   const totalDuration = course.lessons.reduce((acc, l) => acc + (l.duration || 0), 0);
//   const avgRating = course.averageRating || 4.8;

//   return (
//     <div className="container mx-auto px-4 py-12">
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
//         {/* Main Content */}
//         <div className="lg:col-span-2 space-y-8">
//           {/* Header */}
//           <div>
//             <Badge className="mb-4">{course.category}</Badge>
//             <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
//             <p className="text-xl text-muted-foreground mb-6">{course.description}</p>

//             <div className="flex items-center gap-6 text-sm text-muted-foreground">
//               <div className="flex items-center gap-2">
//                 <Users className="h-5 w-5" />
//                 <span>{course._count.enrollments} students</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <Clock className="h-5 w-5" />
//                 <span>{course.lessons.length} lessons</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <Star className="h-5 w-5 text-yellow-500" />
//                 <span>{avgRating.toFixed(1)} rating</span>
//               </div>
//             </div>
//           </div>

//           {/* Instructor Card */}
//           <Card>
//             <CardHeader>
//               <CardTitle>Instructor</CardTitle>
//             </CardHeader>
//             <CardContent className="flex items-center gap-4">
//               <Avatar className="h-16 w-16">
//                 {course.instructor?.image ? (
//                   <AvatarImage src={course.instructor.image} alt={course.instructor.name || ""} />
//                 ) : (
//                   <AvatarFallback>
//                     {course.instructor?.name?.[0] ?? "?"}
//                   </AvatarFallback>
//                 )}
//               </Avatar>
//               <div>
//                 <p className="font-semibold text-lg">
//                   {course.instructor?.name ?? "Unknown Instructor"}
//                 </p>
//                 <p className="text-sm text-muted-foreground">
//                   {course.instructor?.bio || "Expert Instructor"}
//                 </p>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Curriculum */}
//           <Card>
//             <CardHeader>
//               <CardTitle>Curriculum</CardTitle>
//               <CardDescription>
//                 {course.lessons.length} lessons • {Math.floor(totalDuration / 60)}h{" "}
//                 {totalDuration % 60}m total
//               </CardDescription>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-3">
//                 {course.lessons.map((lesson, index) => (
//                   <div
//                     key={lesson.id}
//                     className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition"
//                   >
//                     <div className="flex items-center gap-4">
//                       <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
//                         <PlayCircle className="h-5 w-5 text-primary" />
//                       </div>
//                       <div>
//                         <p className="font-medium">
//                           {index + 1}. {lesson.title}
//                         </p>
//                         <p className="text-sm text-muted-foreground">
//                           {lesson.duration} minutes
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Sidebar: Thumbnail + Actions */}
//         <div className="space-y-6">
//           {/* Thumbnail */}
//           <Card>
//             <CardContent className="p-0">
//               {course.thumbnail ? (
//                 <Image
//                   src={course.thumbnail}
//                   alt={course.title}
//                   width={800}
//                   height={450}
//                   className="w-full rounded-t-lg object-cover aspect-video"
//                   priority
//                 />
//               ) : (
//                 <div className="bg-gray-200 border-2 border-dashed rounded-t-lg w-full aspect-video flex items-center justify-center">
//                   <BookOpen className="h-20 w-20 text-gray-400" />
//                 </div>
//               )}
//             </CardContent>
//           </Card>

//           {/* Enroll Card */}
//           <Card>
//             <CardHeader>
//               <div className="text-3xl font-bold">
//                 {course.price === 0 ? "Free" : `$${course.price.toFixed(2)}`}
//               </div>
//             </CardHeader>
//             <CardContent className="space-y-4">
//               {course.price > 0 ? (
//                 <BuyCourseButton courseId={course.id} price={course.price} />
//               ) : (
//                 <Button size="lg" className="w-full" asChild>
//                   <Link href={`/learn/${courseId}`}>Start Learning Free</Link>
//                 </Button>
//               )}
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// }

// app/courses/[courseId]/page.tsx
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Users, Star, PlayCircle } from "lucide-react";
import Link from "next/link";
import BuyCourseButton from "@/components/courses/BuyCourseButton";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import ChatRoom from "@/components/chat/ChatRoom";

export async function generateMetadata({ params }: { params: Promise<{ courseId: string }> }) {
  const resolvedParams = await params;
  // const courseId = resolvedParams.courseId;
  const {courseId} = resolvedParams;

  if (!courseId) {
    return { title: "Course Not Found | LearnHub LMS" };
  }

  const course = await prisma.course.findFirst({
    where: { id: courseId },
    select: { title: true, description: true, thumbnail: true },
  });

  if (!course) {
    return { title: "Course Not Found | LearnHub LMS" };
  }

  return {
    title: `${course.title} | LearnHub LMS`,
    description: course.description || "Explore this course on LearnHub LMS.",
    openGraph: {
      title: course.title,
      description: course.description,
      images: course.thumbnail ? [course.thumbnail] : ["/og-default.jpg"],
    },
  };
}

export default async function CourseDetailPage({ params }: { params: Promise<{ courseId: string }> }) {
  const resolvedParams = await params;
  // const courseId = resolvedParams.courseId;
  const {courseId} = resolvedParams;

  if (!courseId) notFound();

  const course = await prisma.course.findFirst({
    where: { id: courseId },
    include: {
      instructor: {
        select: { id: true, name: true, image: true, bio: true },
      },
      lessons: {
        orderBy: { order: "asc" },
        select: { id: true, title: true, duration: true },
      },
      _count: { select: { enrollments: true, reviews: true } },
      reviews: {
        take: 5,
        include: { user: { select: { name: true } } },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!course || !course.published) notFound();

  const totalDuration = course.lessons.reduce((acc, l) => acc + (l.duration || 0), 0);
  const avgRating = course.averageRating || 4.8;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <Badge className="mb-4">{course.category}</Badge>
            <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
            <p className="text-xl text-muted-foreground mb-6">{course.description}</p>

            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                <span>{course._count.enrollments} students</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <span>{course.lessons.length} lessons</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                <span>{avgRating.toFixed(1)} rating</span>
              </div>
            </div>
          </div>

          <Card>
            <CardHeader><CardTitle>Instructor</CardTitle></CardHeader>
            <CardContent className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                {course.instructor?.image ? (
                  <AvatarImage src={course.instructor.image} alt={course.instructor.name || ""} />
                ) : (
                  <AvatarFallback>{course.instructor?.name?.[0] ?? "?"}</AvatarFallback>
                )}
              </Avatar>
              <div>
                <p className="font-semibold text-lg">{course.instructor?.name ?? "Unknown Instructor"}</p>
                <p className="text-sm text-muted-foreground">{course.instructor?.bio || "Expert Instructor"}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Curriculum</CardTitle>
              <CardDescription>
                {course.lessons.length} lessons • {Math.floor(totalDuration / 60)}h {totalDuration % 60}m total
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {course.lessons.map((lesson, index) => (
                  <div
                    key={lesson.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <PlayCircle className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{index + 1}. {lesson.title}</p>
                        <p className="text-sm text-muted-foreground">{lesson.duration} minutes</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardContent className="p-0">
              {course.thumbnail ? (
                <Image
                  src={course.thumbnail}
                  alt={course.title}
                  width={800}
                  height={450}
                  className="w-full rounded-t-lg object-cover aspect-video"
                  priority
                />
              ) : (
                <div className="bg-gray-200 border-2 border-dashed rounded-t-lg w-full aspect-video flex items-center justify-center">
                  <BookOpen className="h-20 w-20 text-gray-400" />
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="text-3xl font-bold">
                {course.price === 0 ? "Free" : `$${course.price.toFixed(2)}`}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {course.price > 0 ? (
                <BuyCourseButton courseId={course.id} price={course.price} />
              ) : (
                <Button size="lg" className="w-full" asChild>
                  <Link href={`/learn/${courseId}`}>Start Learning Free</Link>
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Chat Room - Optional: only show after enrollment or for public preview */}
          <ChatRoom courseId={course.id} />
        </div>
      </div>
    </div>
  );
}
```

## 📄 app\(app)\instructor\testimonials\page.tsx
```tsx
// app/instructor/testimonials/page.tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import { Star } from "lucide-react";
import { revalidatePath } from "next/cache";

// Fetch all testimonials
const testimonials = await prisma.testimonial.findMany({
  orderBy: { createdAt: "desc" },
});

async function approveTestimonial(id: string) {
  "use server";

  await prisma.testimonial.update({
    where: { id },
    data: { approved: true },
  });

  // Revalidate home page to show updated testimonials
  revalidatePath("/");
}

export default function TestimonialPage() {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-8">Manage Testimonials</h1>

      {testimonials.length === 0 ? (
        <p className="text-muted-foreground text-center py-10">No testimonials submitted yet.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex flex-col gap-4">
                  <div className="flex-1">
                    <p className="italic text-muted-foreground mb-4">"{t.content}"</p>
                    <div>
                      <p className="font-semibold">{t.name}</p>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                      <div className="flex mt-2">
                        {Array.from({ length: t.rating || 5 }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                        ))}
                      </div>
                    </div>
                  </div>

                  <form action={approveTestimonial.bind(null, t.id)}>
                    <Button
                      type="submit"
                      variant={t.approved ? "default" : "outline"}
                      className="w-full"
                      disabled={t.approved}
                    >
                      {t.approved ? "Approved ✓" : "Approve"}
                    </Button>
                  </form>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
```

## 📄 app\(app)\layout.tsx
```tsx
// app/(app)/layout.tsx
import { Providers } from "../providers";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";


export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    // <html lang="en" suppressHydrationWarning={true} className="scroll-smooth">
    // <body className={cn("min-h-screen bg-background antialiased")}>
    <Providers>
      <div className="min-h-screen bg-background antialiased scroll-smooth">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Toaster />
      </div>
    </Providers>
    // </body>
    // </html>
  );
}
```

## 📄 app\(app)\learn\[courseId]\page.tsx
```tsx
// // app/learn/[courseId]/page.tsx
// import { notFound, redirect } from "next/navigation";
// import { getServerSession } from "next-auth";
// import { authOptions } from "@/lib/auth";
// import { prisma } from "@/lib/prisma";
// import LearningLayout from "@/components/learn/LearningLayout";

// export default async function LearnCoursePage({
//   params,
//   searchParams,
// }: {
//   params: { courseId: string };
//   searchParams: { [key: string]: string | string[] | undefined };
// }) {
//   const session = await getServerSession(authOptions);
//   if (!session?.user) {
//     redirect(`/login?callbackUrl=/learn/${params.courseId}`);
//   }

//   const requestedLessonId = typeof searchParams.lesson === "string" ? searchParams.lesson : undefined;

//   const enrollment = await prisma.enrollment.findUnique({
//     where: {
//       userId_courseId: {
//         userId: session.user.id,
//         courseId: params.courseId,
//       },
//     },
//     include: {
//       course: {
//         include: {
//           lessons: {
//             orderBy: { order: "asc" },
//           },
//         },
//       },
//     },
//   });

//   if (!enrollment) {
//     notFound();
//   }

//   // Determine current lesson (from ?lesson=xxx or first lesson)
//   let currentLessonId = requestedLessonId || enrollment.course.lessons[0]?.id;

//   if (!currentLessonId) {
//     notFound();
//   }

//   // Fetch the current lesson with quizzes
//   const currentLesson = await prisma.lesson.findUnique({
//     where: { id: currentLessonId },
//     include: {
//       quizzes: {
//         include: {
//           questions: true,
//         },
//       },
//     },
//   });

//   if (!currentLesson) {
//     notFound();
//   }

//   // Get user progress
//   const progress = await prisma.progress.findMany({
//     where: {
//       userId: session.user.id,
//       courseId: params.courseId,
//     },
//     select: {
//       lessonId: true,
//       completed: true,
//       watchedTime: true,
//     },
//   });

//   return (
//     <LearningLayout
//       course={enrollment.course}
//       enrollment={enrollment}
//       currentLesson={currentLesson}
//       userProgress={progress}
//       userId={session.user.id}
//     />
//   );
// }

// app/learn/[courseId]/page.tsx
import { notFound, redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import LearningLayout from "@/components/learn/LearningLayout";
import ChatRoom from "@/components/chat/ChatRoom";

export default async function LearnCoursePage({
  params,
  searchParams,
}: {
  params: Promise<{ courseId: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedParams = await params;
  const resolvedSearch = await searchParams;

  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect(`/login?callbackUrl=/learn/${resolvedParams.courseId}`);
  }

  const requestedLessonId =
    typeof resolvedSearch.lesson === "string" ? resolvedSearch.lesson : undefined;

  const enrollment = await prisma.enrollment.findUnique({
    where: {
      userId_courseId: {
        userId: session.user.id,
        courseId: resolvedParams.courseId,
      },
    },
    include: {
      course: {
        include: {
          lessons: {
            orderBy: { order: "asc" },
          },
        },
      },
    },
  });

  if (!enrollment) {
    notFound();
  }

  let currentLessonId = requestedLessonId || enrollment.course.lessons[0]?.id;

  if (!currentLessonId) {
    notFound();
  }

  const currentLesson = await prisma.lesson.findUnique({
    where: { id: currentLessonId },
    include: {
      quizzes: {
        include: {
          questions: true,
        },
      },
    },
  });

  if (!currentLesson) {
    notFound();
  }

  const progress = await prisma.progress.findMany({
    where: {
      userId: session.user.id,
      courseId: resolvedParams.courseId,
    },
    select: {
      lessonId: true,
      completed: true,
      watchedTime: true,
    },
  });

  return (
    <LearningLayout
      course={enrollment.course}
      enrollment={enrollment}
      currentLesson={currentLesson}
      userProgress={progress}
      userId={session.user.id}
    >
      {/* You can place ChatRoom here or inside LearningLayout */}
      <div className="mt-8">
        <ChatRoom courseId={resolvedParams.courseId} />
      </div>
    </LearningLayout>
  );
}
```

## 📄 app\(app)\page.tsx
```tsx
// app/(app)/page.tsx
import type { Metadata } from "next";
import { Suspense } from "react";
import FeaturedCourses from "@/components/courses/FeaturedCourses";
import Testimonials from "@/components/instructor/Testimonials";
import HeroSection from "@/components/common/HeroSection";

export const metadata: Metadata = {
  title: "LearnHub LMS - Online Learning Platform",
  description: "Discover high-quality courses from expert instructors.",
};

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <Suspense fallback={<div>Loading featured courses...</div>}>
        <FeaturedCourses />
      </Suspense>
      <Suspense fallback={<div>Loading testimonials...</div>}>
        <Testimonials />
      </Suspense>
    </div>
  );
}
```

## 📄 app\(app)\payment\success\page.tsx
```tsx
import { Suspense } from "react";
import PaymentSuccessContent from "@/components/payment/PaymentSuccessContent";
import { Loader2 } from "lucide-react";

export const metadata = {
  title: "Payment Success | LearnHub LMS",
  description: "Your payment was successful and enrollment is complete.",
};

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4" />
          <p>Verifying your payment...</p>
        </div>
      </div>
    }>
      <PaymentSuccessContent />
    </Suspense>
  );
}
```

## 📄 app\(app)\profile\page.tsx
```tsx
// app/profile/page.tsx
"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Loader2, User, Mail, Calendar, BookOpen } from "lucide-react";

const profileSchema = z
  .object({
    name: z.string().min(2).max(50),
    email: z.string().email(),
    bio: z.string().max(500).optional(),
    image: z.string().url().optional().or(z.literal("")),
    currentPassword: z.string().optional(),
    newPassword: z.string().min(6).optional().or(z.literal("")),
    confirmPassword: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.newPassword && !data.currentPassword) {
        return false;
      }
      if (data.newPassword !== data.confirmPassword) {
        return false;
      }
      return true;
    },
    {
      message: "Passwords don't match or current password is required",
      path: ["confirmPassword"],
    },
  );

export default function ProfilePage() {
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);
  const [isSaving, setIsSaving] = useState(false);

  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "",
      email: "",
      bio: "",
      image: "",
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await fetch("/api/profile");
      if (response.ok) {
        const data = await response.json();
        form.reset({
          name: data.name,
          email: data.email,
          bio: data.bio || "",
          image: data.image || "",
        });
        setStats(data._count);
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = async (values: z.infer<typeof profileSchema>) => {
    setIsSaving(true);
    try {
      const updateData: any = {
        name: values.name,
        bio: values.bio,
        image: values.image,
      };

      if (values.newPassword) {
        updateData.password = values.newPassword;
      }

      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updateData),
      });

      if (response.ok) {
        // Clear password fields
        form.setValue("currentPassword", "");
        form.setValue("newPassword", "");
        form.setValue("confirmPassword", "");
        alert("Profile updated successfully!");
      } else {
        throw new Error("Failed to update profile");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Profile Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="flex items-center space-x-4 mb-6">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src={form.watch("image")} />
                      <AvatarFallback>
                        <User className="h-10 w-10" />
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <FormField
                        control={form.control}
                        name="image"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Profile Image URL</FormLabel>
                            <FormControl>
                              <Input placeholder="https://example.com/avatar.jpg" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input disabled {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="bio"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Bio</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell us about yourself..."
                            className="min-h-25"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="space-y-4 pt-6 border-t">
                    <h3 className="text-lg font-semibold">Change Password</h3>

                    <FormField
                      control={form.control}
                      name="currentPassword"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Current Password</FormLabel>
                          <FormControl>
                            <Input type="password" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="newPassword"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>New Password</FormLabel>
                            <FormControl>
                              <Input type="password" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="confirmPassword"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Confirm New Password</FormLabel>
                            <FormControl>
                              <Input type="password" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <Button type="submit" disabled={isSaving}>
                    {isSaving ? "Saving..." : "Save Changes"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <BookOpen className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Courses Enrolled</p>
                  <p className="text-lg font-semibold">{stats?.enrollments || 0}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500">Member Since</p>
                  <p className="text-lg font-semibold">
                    {new Date().toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                    })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Account Security</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Two-Factor Authentication</p>
                <p className="text-sm">Not enabled</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Last Login</p>
                <p className="text-sm">Today, 10:30 AM</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
```

## 📄 app\(auth)\forgot-password\page.tsx
```tsx
// app/(auth)/forgot-password/page.tsx
import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

// Correct metadata (NO viewport here)
export const metadata: Metadata = {
  title: "Forgot Password | LearnHub LMS",
  description: "Enter your email to receive a password reset link.",
};

// Separate viewport export (this removes the "Unsupported viewport" warning)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function ForgotPasswordPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Forgot Password</h1>
          <p className="text-gray-600 mt-2">
            Enter your email to receive a password reset link
          </p>
        </div>

        <Suspense
          fallback={
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">Loading form...</p>
            </div>
          }
        >
          <ForgotPasswordForm />
        </Suspense>

        <p className="text-center text-sm text-gray-500 mt-8">
          Remember your password?{" "}
          <a href="/login" className="font-medium text-primary hover:underline">
            Sign in
          </a>
        </p>
      </div>
    </div>
  );
}
```

## 📄 app\(auth)\layout.tsx
```tsx
// app/(auth)/layout.tsx
import type { Metadata } from "next";
import { Providers } from "../providers";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Providers>
      <div className="min-h-screen bg-background antialiased scroll-smooth">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Toaster />
      </div>
    </Providers>
  )}
```

## 📄 app\(auth)\login\page.tsx
```tsx
// app/(auth)/login/page.tsx
import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Login | LearnHub LMS",
  description: "Sign in to your account and continue learning.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Welcome Back</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Sign in to continue your learning journey
          </p>
        </div>

        <Suspense fallback={<div>Loading login form...</div>}>
          <LoginForm />
        </Suspense>        
      </div>
    </div>
  );
}
```

## 📄 app\(auth)\register\page.tsx
```tsx
// app/(auth)/register/page.tsx
import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Sign Up | LearnHub LMS",
  description: "Create your account and start learning today.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Create an Account</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Join LearnHub and start your learning journey today
          </p>
        </div>

        <Suspense fallback={<div>Loading registration form...</div>}>
          <RegisterForm />
        </Suspense>

        {/* <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-8">
          Already have an account?{" "}
          <a href="/login" className="font-medium text-primary hover:underline">
            Sign in
          </a>
        </p> */}
      </div>
    </div>
  );
}
```

## 📄 app\(auth)\reset-password\page.tsx
```tsx
// app/(auth)/reset-password/page.tsx
import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import ResetPasswordForm from "@/components/auth/ResetPasswordForm";

// ── Correct metadata export (NO viewport here)
export const metadata: Metadata = {
  title: "Reset Password | LearnHub LMS",
  description: "Reset your password to regain access to your account.",
};

// ── Separate viewport export (this removes the warning)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  // Add any other viewport settings you had previously (e.g. themeColor, colorScheme)
};

export default function ResetPasswordPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-900">
          Reset Password
        </h1>

        <Suspense
          fallback={
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">Loading reset form...</p>
            </div>
          }
        >
          <ResetPasswordForm />
        </Suspense>

        <p className="text-center text-sm text-gray-500 mt-8">
          <a href="/login" className="text-primary hover:underline">
            Back to Login
          </a>
        </p>
      </div>
    </div>
  );
}
```

## 📄 app\(dashboard)\admin\courses\page.tsx
```tsx
// app/(dashboard)/admin/courses/page.tsx
import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import CoursesTable from "@/components/admin/CoursesTable";

// Metadata
export const metadata: Metadata = {
  title: "Courses Management | Admin - LearnHub LMS",
  description: "Manage all courses on the platform - publish, edit, delete.",
};

// Viewport (fixes mobile zoom issues)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function AdminCoursesPage() {
  return (
    <DashboardLayout
      title="Course Management"
      description="Review, publish, edit, and delete courses platform-wide."
    >
      <Suspense
        fallback={
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading courses...</p>
          </div>
        }
      >
        <CoursesTable />
      </Suspense>
    </DashboardLayout>
  );
}
```

## 📄 app\(dashboard)\admin\page.tsx
```tsx
// app/(dashboard)/admin/page.tsx
import type { Metadata } from "next";
import DashboardLayout from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Users, BookOpen, DollarSign, Settings, AlertTriangle, BarChart3 } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Admin Dashboard | LearnHub LMS",
  description: "Platform overview, user management, course moderation, and analytics.",
};

export default function AdminDashboard() {
  // Mock stats (replace with real Prisma fetches later)
  const stats = {
    totalUsers: 1250,
    activeCourses: 48,
    pendingApprovals: 7,
    monthlyRevenue: 8420,
    newSignups: 89,
    supportTickets: 23,
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">+12% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Active Courses</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeCourses}</div>
              <p className="text-xs text-muted-foreground mt-1">+5 new this week</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
              <AlertTriangle className="h-4 w-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-600">{stats.pendingApprovals}</div>
              <p className="text-xs text-muted-foreground mt-1">Review required</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.monthlyRevenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">+18% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">New Signups</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.newSignups}</div>
              <p className="text-xs text-muted-foreground mt-1">This month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">Open Tickets</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.supportTickets}</div>
              <p className="text-xs text-muted-foreground mt-1">Support queue</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Manage Users</CardTitle>
              <CardDescription>View, edit, ban, or promote users</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <Button asChild variant="outline" className="justify-start">
                <Link href="/admin/users">
                  <Users className="mr-2 h-5 w-5" />
                  All Users
                </Link>
              </Button>
              <Button asChild variant="outline" className="justify-start">
                <Link href="/admin/users?role=instructor">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Instructors
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Course Moderation</CardTitle>
              <CardDescription>Approve/reject pending courses</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <Button asChild variant="outline" className="justify-start">
                <Link href="/admin/courses">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Pending Courses ({stats.pendingApprovals})
                </Link>
              </Button>
              <Button asChild variant="outline" className="justify-start">
                <Link href="/admin/courses?status=published">
                  <BarChart3 className="mr-2 h-5 w-5" />
                  Published Courses
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Platform Settings</CardTitle>
              <CardDescription>Global configuration & payouts</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <Button asChild variant="outline" className="justify-start">
                <Link href="/dashboard/settings">
                  <Settings className="mr-2 h-5 w-5" />
                  General Settings
                </Link>
              </Button>
              <Button asChild variant="outline" className="justify-start">
                <Link href="/admin/settings/payments">
                  <DollarSign className="mr-2 h-5 w-5" />
                  Payments & Payouts
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
```

## 📄 app\(dashboard)\admin\users\page.tsx
```tsx
// app/(dashboard)/admin/users/page.tsx
import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import UsersTable from "@/components/admin/UsersTable";

export const metadata: Metadata = {
  title: "Users Management | Admin - LearnHub LMS",
  description: "Manage all users - change roles, activate/deactivate, view activity.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function AdminUsersPage() {
  return (
    <DashboardLayout
      title="Users Management"
      description="View, edit roles, manage status, and monitor all platform users."
    >
      <Suspense
        fallback={
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading users...</p>
          </div>
        }
      >
        <UsersTable />
      </Suspense>
    </DashboardLayout>
  );
}
```

## 📄 app\(dashboard)\dashboard\page.tsx
```tsx
// app/(dashboard)/page.tsx
import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import AdminDashboard from "@/components/admin/AdminDashboard";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";

// Metadata (page-specific override)
export const metadata: Metadata = {
  title: "Dashboard | LearnHub LMS",
  description: "Overview of your learning progress, courses, earnings, and admin tools.",
};

// Viewport (fixes mobile zoom issues)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  // Redirect unauthenticated users
  if (!session) {
    redirect("/login");
  }

  // Redirect non-admin/instructor roles
  if (!["ADMIN", "INSTRUCTOR"].includes(session.user.role)) {
    redirect("/login");
  }

  // Optional: non-admins go to instructor dashboard
  if (session.user.role !== "ADMIN") {
    redirect("/dashboard/instructor");
  }

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 dark:bg-slate-950 p-4 md:p-8">
          <div className="container mx-auto space-y-8">
            {/* Stat Cards Skeleton */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-32 w-full bg-gray-200 dark:bg-slate-800 rounded-xl animate-pulse"
                />
              ))}
            </div>

            {/* Chart Skeleton */}
            <div className="h-96 w-full bg-gray-200 dark:bg-slate-800 rounded-xl animate-pulse" />

            {/* Recent Activity Skeleton */}
            <div className="h-48 w-full bg-gray-200 dark:bg-slate-800 rounded-xl animate-pulse" />
          </div>
        </div>
      }
    >
      <AdminDashboard />
    </Suspense>
  );
}

// Force dynamic rendering (important for session/auth)
export const dynamic = "force-dynamic";
```

## 📄 app\(dashboard)\instructor\analytics\page.tsx
```tsx
// app/(dashboard)/instructor/analytics/page.tsx
import type { Metadata, Viewport } from "next";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import InstructorEarnings from "@/components/instructor/InstructorEarnings";

export const metadata: Metadata = {
  title: "Earnings & Analytics | Instructor - LearnHub LMS",
  description: "Track your course earnings, student count, and revenue trends.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function InstructorAnalyticsPage() {
  return (
    <DashboardLayout
      title="Earnings & Analytics"
      description="Monitor your revenue, student engagement, and course performance."
    >
      <InstructorEarnings />
    </DashboardLayout>
  );
}
```

## 📄 app\(dashboard)\instructor\courses\create\page.tsx
```tsx
// // app/instructor/courses/create/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { CourseThumbnailUpload } from "@/components/upload/CourseThumbnailUpload";
import { CourseBannerUpload } from "@/components/upload/CourseBannerUpload";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { useAppDispatch } from "@/hooks/useAppSelector";
import { showSuccess, showError } from "@/features/ui/uiSlice";

export default function CreateCoursePage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: 0,
    category: "",
    level: "beginner" as "beginner" | "intermediate" | "advanced",
  });

  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [bannerUrl, setBannerUrl] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" ? parseFloat(value) || 0 : value,
    }));
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.category.trim()) newErrors.category = "Category is required";
    if (!formData.description.trim()) newErrors.description = "Description is required";
    if (!thumbnailUrl) newErrors.thumbnail = "Thumbnail is required";
    if (!bannerUrl) newErrors.banner = "Banner is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formData.title.trim(),
          description: formData.description.trim(),
          price: formData.price,
          category: formData.category.trim(),
          level: formData.level,
          thumbnailUrl,
          bannerUrl,
          status: "draft",
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to create course");
      }

      const course = await response.json();

      dispatch(showSuccess("Course created successfully!"));
      router.push(`/instructor/courses/${course.id}/edit`);
    } catch (error: any) {
      dispatch(showError(error.message || "Failed to create course. Please try again."));
      console.error("Course creation error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid =
    formData.title.trim() &&
    formData.category.trim() &&
    formData.description.trim() &&
    thumbnailUrl &&
    bannerUrl;

  return (
    <div className="container max-w-5xl mx-auto py-10 px-4">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">Create New Course</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Fill in the details below to start building your course
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        {/* Course Banner */}
        <Card className="overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900">
            <CardTitle className="text-2xl">Course Banner</CardTitle>
            <CardDescription className="text-base mt-2">
              Wide hero image that appears at the top of your course page
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-8">
            <div className="mb-6">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Recommended size: 1920×1080px • Max 4MB
              </p>
            </div>
            <CourseBannerUpload 
              onUploadComplete={setBannerUrl}
              existingUrl={bannerUrl}
            />
            {errors.banner && <p className="text-sm text-red-500 mt-3">{errors.banner}</p>}
          </CardContent>
        </Card>

        {/* Thumbnail & Basic Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Thumbnail & Basic Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Thumbnail */}
              <div>
                <Label className="text-lg font-semibold mb-4 block">
                  Course Thumbnail <span className="text-red-500">*</span>
                </Label>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                  Square image shown in course listings and search results
                  <br />
                  Recommended: 1280×720px • Max 4MB
                </p>
                <CourseThumbnailUpload
                  value={thumbnailUrl}           // ✅ NEW: Form-style prop
                  onChange={setThumbnailUrl}     // ✅ NEW: Form-style prop (also works as onUploadComplete)
                  existingUrl={thumbnailUrl}     // ✅ OLD: Backward compatible
                />
                {errors.thumbnail && (
                  <p className="text-sm text-red-500 mt-3">{errors.thumbnail}</p>
                )}
              </div>

              {/* Basic Fields */}
              <div className="space-y-6">
                <div>
                  <Label htmlFor="title">
                    Course Title <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g., Complete Web Development Bootcamp"
                    className="mt-2"
                  />
                  {errors.title && <p className="text-sm text-red-500 mt-1">{errors.title}</p>}
                </div>

                <div>
                  <Label htmlFor="category">
                    Category <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    placeholder="e.g., Web Development, Design, Business"
                    className="mt-2"
                  />
                  {errors.category && (
                    <p className="text-sm text-red-500 mt-1">{errors.category}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="price">Price (USD)</Label>
                  <Input
                    id="price"
                    name="price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="0.00 for free courses"
                    className="mt-2"
                  />
                  <p className="text-xs text-gray-500 mt-1">Enter 0 for free course</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Description */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">
              Course Description <span className="text-red-500">*</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Write a compelling description that explains what students will learn, why this course is valuable, and who it's for..."
              rows={8}
              className="resize-none"
            />
            {errors.description && (
              <p className="text-sm text-red-500 mt-2">{errors.description}</p>
            )}
          </CardContent>
        </Card>

        {/* Level Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Course Level</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              {(["beginner", "intermediate", "advanced"] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, level }))}
                  className={`
                    px-8 py-4 rounded-xl font-medium text-lg capitalize transition-all
                    ${
                      formData.level === level
                        ? "bg-blue-600 text-white shadow-lg scale-105"
                        : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                    }
                  `}
                >
                  {level === "beginner" && "👶 Beginner"}
                  {level === "intermediate" && "🛠️ Intermediate"}
                  {level === "advanced" && "🚀 Advanced"}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Submit */}
        <div className="flex justify-end gap-4 pt-8">
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => router.back()}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting || !isFormValid}
            className="min-w-48"
          >
            {isSubmitting ? "Creating Course..." : "Create Course"}
          </Button>
        </div>
      </form>
    </div>
  );
}
```

## 📄 app\(dashboard)\instructor\courses\page.tsx
```tsx
// app/(dashboard)/instructor/courses/page.tsx
import type { Metadata, Viewport } from "next";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "My Courses | Instructor - LearnHub LMS",
  description: "Create, edit, publish, and manage your courses.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function InstructorCoursesPage() {
  return (
    <DashboardLayout
      title="My Courses"
      description="View, edit, and create your teaching content."
    >
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Your Courses</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage all your created and published courses
          </p>
        </div>
        <Button asChild size="lg">
          <Link href="/instructor/courses/create">
            <PlusCircle className="mr-2 h-5 w-5" />
            Create New Course
          </Link>
        </Button>
      </div>

      {/* Course list placeholder - replace with real table/component */}
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-8 text-center">
        <h3 className="text-xl font-semibold mb-4">No courses yet</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Start sharing your knowledge by creating your first course.
        </p>
        <Button asChild>
          <Link href="/instructor/courses/create">
            Create Your First Course
          </Link>
        </Button>
      </div>
    </DashboardLayout>
  );
}
```

## 📄 app\(dashboard)\instructor\courses\[courseId]\earnings\page.tsx
```tsx
// app/instructor/earnings/page.tsx
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { redirect } from "next/navigation";

export default async function InstructorEarnings() {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== "INSTRUCTOR") {
    redirect("/");
  }

  const earnings = await prisma.enrollment.aggregate({
    where: {
      course: { instructorId: session.user.id },
      pricePaid: { gt: 0 },
    },
    _sum: {
      instructorEarning: true,
    },
    _count: true,
  });

  const totalEarnings = earnings._sum.instructorEarning || 0;
  const totalPaidStudents = earnings._count;

  return (
    <div className="container mx-auto py-8 space-y-8">
      <h1 className="text-3xl font-bold">My Earnings</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Total Earnings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-green-600">
              ${totalEarnings.toFixed(2)}
            </div>
            <p className="text-sm text-muted-foreground mt-2">Your 80% share</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Paid Students</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{totalPaidStudents}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue Split</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p>You earn: <strong>80%</strong></p>
            <p>Platform fee: <strong>20%</strong></p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
```

## 📄 app\(dashboard)\instructor\courses\[courseId]\edit\page.tsx
```tsx
// app/instructor/courses/[courseId]/edit/page.tsx
import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import EditCourseForm from "@/components/instructor/EditCourseForm";  // ← create this next

export const metadata: Metadata = {
  title: "Edit Course | Instructor - LearnHub LMS",
  description: "Update course title, description, price, thumbnail, lessons, and settings.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default async function EditCoursePage({
  params,
}: {
  params: { courseId: string };
}) {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "INSTRUCTOR") {
    redirect("/login");
  }

  return (
    <div className="container max-w-7xl mx-auto py-8 px-4">
      <Suspense
        fallback={
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 dark:text-gray-400">Loading course editor...</p>
          </div>
        }
      >
        <EditCourseForm courseId={params.courseId} />
      </Suspense>
    </div>
  );
}

export const dynamic = "force-dynamic";
```

## 📄 app\(dashboard)\instructor\courses\[courseId]\lessons\create\page.tsx
```tsx
// app/(dashboard)/instructor/courses/[courseId]/lessons/create/page.tsx
"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { UploadDropzone } from "@/lib/uploadthing-components";
import { CourseMaterialUpload } from "@/components/upload/CourseMaterialUpload";

import { useAppDispatch } from "@/hooks/useAppSelector";
import { showSuccess, showError } from "@/features/ui/uiSlice";

export default function CreateLessonPage() {
  const router = useRouter();
  const { courseId } = useParams() as { courseId: string };
  const dispatch = useAppDispatch();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [materialUrls, setMaterialUrls] = useState<string[]>([]);
  const [materialNames, setMaterialNames] = useState<string[]>([]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    order: 1,
    isFree: false,
    published: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "order" ? parseInt(value) || 1 : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      dispatch(showError("Lesson title is required"));
      return;
    }

    if (!videoUrl) {
      dispatch(showError("Please upload a video for this lesson"));
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`/api/courses/${courseId}/lessons`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formData.title.trim(),
          description: formData.description.trim(),
          order: formData.order,
          videoUrl,
          materialUrls,
          materialNames,
          isFree: formData.isFree,
          published: formData.published,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to create lesson");
      }

      dispatch(showSuccess("Lesson created successfully!"));
      router.push(`/instructor/courses/${courseId}/lessons`);
    } catch (error: any) {
      dispatch(showError(error.message || "Failed to create lesson"));
      console.error("Lesson creation error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container max-w-5xl mx-auto py-10 px-4">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">Create New Lesson</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Add a new lesson to your course with video and supporting materials
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-12">
        {/* Lesson Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Lesson Details</CardTitle>
            <CardDescription>
              Enter the title, description, and settings for this lesson
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g., Introduction to React Hooks"
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="What will students learn in this lesson?"
                rows={6}
                className="mt-2"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label htmlFor="order">Order</Label>
                <Input
                  id="order"
                  name="order"
                  type="number"
                  min="1"
                  value={formData.order}
                  onChange={handleInputChange}
                  className="mt-2"
                />
              </div>

              <div className="flex items-center space-x-3 mt-6">
                <Switch
                  checked={formData.isFree}
                  onCheckedChange={(checked) =>
                    setFormData((prev) => ({ ...prev, isFree: checked }))
                  }
                />
                <Label className="cursor-pointer font-medium">Free preview lesson</Label>
              </div>

              <div className="flex items-center space-x-3 mt-6">
                <Switch
                  checked={formData.published}
                  onCheckedChange={(checked) =>
                    setFormData((prev) => ({ ...prev, published: checked }))
                  }
                />
                <Label className="cursor-pointer font-medium">Publish immediately</Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Video Upload */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Lesson Video *</CardTitle>
            <CardDescription>Upload the main video content for this lesson</CardDescription>
          </CardHeader>
          <CardContent>
            {videoUrl ? (
              <div className="space-y-6">
                <video
                  src={videoUrl}
                  controls
                  className="w-full rounded-xl shadow-lg border"
                  preload="metadata"
                >
                  Your browser does not support the video tag.
                </video>
                <div className="flex items-center justify-between">
                  <p className="text-green-600 font-medium">Video uploaded successfully</p>
                  <Button type="button" variant="outline" onClick={() => setVideoUrl("")}>
                    Replace Video
                  </Button>
                </div>
              </div>
            ) : (
              <UploadDropzone
                endpoint="lessonVideoUploader"
                onClientUploadComplete={(res) => {
                  const url = res?.[0]?.ufsUrl;
                  if (url) {
                    setVideoUrl(url);
                    dispatch(showSuccess("Video uploaded successfully"));
                  }
                }}
                onUploadError={(err) => {
                  dispatch(showError(err.message || "Video upload failed"));
                }}
                appearance={{
                  button:
                    "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 py-5 rounded-xl text-lg shadow-lg transition-all",
                  container:
                    "border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl p-16 text-center hover:border-blue-400 transition-colors",
                  label: "text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",
                  allowedContent: "text-sm text-gray-500 mt-4",
                  uploadIcon: "w-20 h-20 text-gray-400 mb-6",
                }}
              />
            )}
          </CardContent>
        </Card>

        {/* Materials Upload */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Additional Materials (Optional)</CardTitle>
            <CardDescription>
              Upload PDFs, slides, code samples, or other supporting files
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CourseMaterialUpload
              courseId={courseId}
              lessonId="" // Will be filled server-side after lesson creation
              onUploadComplete={(urls, names) => {
                setMaterialUrls(urls);
                setMaterialNames(names);
              }}
              maxFiles={10}
            />
          </CardContent>
        </Card>

        {/* Submit */}
        <div className="flex justify-end gap-6 pt-8">
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => router.back()}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting || !formData.title || !videoUrl}
            className="min-w-64"
          >
            {isSubmitting ? "Creating Lesson..." : "Create Lesson"}
          </Button>
        </div>
      </form>
    </div>
  );
}
```

## 📄 app\(dashboard)\instructor\courses\[courseId]\lessons\page.tsx
```tsx
// app/instructor/courses/[courseId]/lessons/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

import { useAppDispatch } from "@/hooks/useAppSelector";
import { showSuccess, showError } from "@/features/ui/uiSlice";

import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

interface Lesson {
  id: string;
  title: string;
  description: string;
  order: number;
  published: boolean;
  isFree: boolean;
  videoUrl: string;
}

export default function LessonsPage() {
  const { courseId } = useParams() as { courseId: string };
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchLessons();
  }, [courseId]);

  const fetchLessons = async () => {
    try {
      const res = await fetch(`/api/courses/${courseId}/lessons`);
      if (!res.ok) throw new Error("Failed to fetch lessons");
      const data = await res.json();
      setLessons(data);
    } catch (error) {
      dispatch(showError("Failed to load lessons"));
    } finally {
      setIsLoading(false);
    }
  };

  const handleDragEnd = async (result: any) => {
    if (!result.destination) return;

    const items = Array.from(lessons);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setLessons(items);

    // Update order on server
    try {
      await fetch(`/api/courses/${courseId}/lessons/reorder`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lessons: items.map((lesson, index) => ({
            id: lesson.id,
            order: index + 1,
          })),
        }),
      });
    } catch (error) {
      dispatch(showError("Failed to reorder lessons"));
      fetchLessons(); // revert on error
    }
  };

  const togglePublished = async (lessonId: string, published: boolean) => {
    try {
      await fetch(`/api/courses/${courseId}/lessons/${lessonId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published }),
      });
      setLessons(lessons.map((l) => (l.id === lessonId ? { ...l, published } : l)));
      dispatch(showSuccess("Lesson updated"));
    } catch (error) {
      dispatch(showError("Failed to update lesson"));
    }
  };

  if (isLoading) {
    return <div className="container py-10">Loading lessons...</div>;
  }

  return (
    <div className="container max-w-5xl mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Course Lessons</h1>
          <p className="text-gray-600 mt-2">Manage and reorder your lessons</p>
        </div>
        <Button onClick={() => router.push(`/instructor/courses/${courseId}/lessons/create`)}>
          Add New Lesson
        </Button>
      </div>

      {lessons.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-gray-500 mb-6">No lessons yet</p>
            <Button onClick={() => router.push(`/instructor/courses/${courseId}/lessons/create`)}>
              Create Your First Lesson
            </Button>
          </CardContent>
        </Card>
      ) : (
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="lessons">
            {(provided) => (
              <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-4">
                {lessons.map((lesson, index) => (
                  <Draggable key={lesson.id} draggableId={lesson.id} index={index}>
                    {(provided, snapshot) => (
                      <Card
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className={snapshot.isDragging ? "opacity-70" : ""}
                      >
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="text-2xl font-bold text-gray-400">#{index + 1}</div>
                              <div>
                                <CardTitle>{lesson.title}</CardTitle>
                                <CardDescription className="mt-1">
                                  {lesson.description || "No description"}
                                </CardDescription>
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              {lesson.isFree && <Badge variant="secondary">Free Preview</Badge>}
                              <div className="flex items-center gap-2">
                                <Switch
                                  checked={lesson.published}
                                  onCheckedChange={(checked) => togglePublished(lesson.id, checked)}
                                />
                                <span className="text-sm">
                                  {lesson.published ? "Published" : "Draft"}
                                </span>
                              </div>
                            </div>
                          </div>
                        </CardHeader>
                      </Card>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      )}
    </div>
  );
}
```

## 📄 app\(dashboard)\instructor\courses\[courseId]\lessons\[lessonId]\edit\page.tsx
```tsx
// app/(dashboard)/instructor/courses/[id]/lessons/[lessonId]/edit/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { LessonVideoUpload } from "@/components/upload/LessonVideoUpload";
import { CourseMaterialUpload } from "@/components/upload/CourseMaterialUpload";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useAppDispatch } from "@/hooks/useAppSelector";
import { showSuccess, showError } from "@/features/ui/uiSlice";

interface LessonData {
  id: string;
  title: string;
  description: string;
  order: number;
  duration: number;
  videoUrl: string;
  materials: Array<{ id: string; name: string; url: string; type: string }>;
  isPublished: boolean;
}

export default function EditLessonPage({
  params,
}: {
  params: { courseId: string; lessonId: string };
}) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [lesson, setLesson] = useState<LessonData>({
    id: "",
    title: "",
    description: "",
    order: 0,
    duration: 0,
    videoUrl: "",
    materials: [],
    isPublished: false,
  });

  // Fetch lesson data
  useEffect(() => {
    const fetchLesson = async () => {
      try {
        const response = await fetch(`/api/courses/${params.courseId}/lessons/${params.lessonId}`);
        if (!response.ok) throw new Error("Failed to fetch lesson");
        const data = await response.json();
        setLesson(data);
      } catch (error) {
        dispatch(showError("Failed to load lesson data"));
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLesson();
  }, [params.courseId, params.lessonId, dispatch]);

  const handleVideoUpload = async (url: string) => {
    setLesson((prev) => ({ ...prev, videoUrl: url }));

    // Auto-save video URL
    try {
      await fetch(`/api/courses/${params.courseId}/lessons/${params.lessonId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ videoUrl: url }),
      });
    } catch (error) {
      console.error("Failed to save video URL:", error);
    }
  };

  const handleMaterialUpload = async (urls: string[], fileNames: string[]) => {
    const newMaterials = urls.map((url, index) => ({
      id: `material-${Date.now()}-${index}`,
      name: fileNames[index] || "Material",
      url,
      type: url.split(".").pop()?.toLowerCase() || "file",
    }));

    setLesson((prev) => ({
      ...prev,
      materials: [...prev.materials, ...newMaterials],
    }));

    // Save materials
    try {
      await fetch(`/api/courses/${params.courseId}/lessons/${params.lessonId}/materials`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ materials: newMaterials }),
      });
    } catch (error) {
      console.error("Failed to save materials:", error);
    }
  };

  const removeMaterial = async (materialId: string) => {
    setLesson((prev) => ({
      ...prev,
      materials: prev.materials.filter((m) => m.id !== materialId),
    }));

    // Delete from server
    try {
      await fetch(
        `/api/courses/${params.courseId}/lessons/${params.lessonId}/materials/${materialId}`,
        {
          method: "DELETE",
        },
      );
    } catch (error) {
      console.error("Failed to delete material:", error);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch(`/api/courses/${params.courseId}/lessons/${params.lessonId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: lesson.title,
          description: lesson.description,
          order: lesson.order,
        }),
      });

      if (!response.ok) throw new Error("Failed to save lesson");

      dispatch(showSuccess("Lesson saved successfully!"));
    } catch (error) {
      dispatch(showError("Failed to save lesson"));
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">Loading lesson...</div>
      </div>
    );
  }

  return (
    <div className="container max-w-6xl mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Edit Lesson</h1>
          <p className="text-gray-600 mt-2">Update lesson content and materials</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => router.push(`/instructor/courses/${params.courseId}`)}
          >
            Back to Course
          </Button>
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving ? "Saving..." : "Save Lesson"}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="content" className="space-y-6">
        <TabsList>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="video">Video</TabsTrigger>
          <TabsTrigger value="materials">Materials</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Content Tab */}
        <TabsContent value="content">
          <Card>
            <CardContent className="pt-6 space-y-6">
              <div>
                <Label htmlFor="title">Lesson Title</Label>
                <Input
                  id="title"
                  value={lesson.title}
                  onChange={(e) => setLesson((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter lesson title"
                />
              </div>

              <div>
                <Label htmlFor="description">Lesson Description</Label>
                <Textarea
                  id="description"
                  value={lesson.description}
                  onChange={(e) =>
                    setLesson((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Describe what students will learn in this lesson..."
                  rows={6}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="order">Lesson Order</Label>
                  <Input
                    id="order"
                    type="number"
                    value={lesson.order}
                    onChange={(e) =>
                      setLesson((prev) => ({
                        ...prev,
                        order: parseInt(e.target.value) || 0,
                      }))
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <Input
                    id="duration"
                    type="number"
                    value={lesson.duration}
                    onChange={(e) =>
                      setLesson((prev) => ({
                        ...prev,
                        duration: parseInt(e.target.value) || 0,
                      }))
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Video Tab */}
        <TabsContent value="video">
          <Card>
            <CardContent className="pt-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Lesson Video</h3>
                <p className="text-gray-600">
                  Upload the video for this lesson. Max file size: 100MB
                </p>
              </div>

              <LessonVideoUpload                
                onChange={handleVideoUpload}
                existingUrl={lesson.videoUrl}
              />

              {lesson.videoUrl && (
                <div className="mt-6">
                  <h4 className="font-medium mb-2">Video Preview</h4>
                  <div className="aspect-video bg-black rounded-lg overflow-hidden">
                    <video src={lesson.videoUrl} controls className="w-full h-full" />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Materials Tab */}
        <TabsContent value="materials">
          <Card>
            <CardContent className="pt-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Course Materials</h3>
                <p className="text-gray-600">
                  Upload PDFs, documents, or other materials for this lesson
                </p>
              </div>

              {/* Upload Component */}
              <div className="mb-8">
                <CourseMaterialUpload
                  courseId={params.courseId}
                  lessonId={params.lessonId}
                  onUploadComplete={(urls: string[]) => handleMaterialUpload(urls, [])}
                />
              </div>

              {/* Materials List */}
              {lesson.materials.length > 0 && (
                <div>
                  <h4 className="font-medium mb-4">Uploaded Materials</h4>
                  <div className="space-y-3">
                    {lesson.materials.map((material) => (
                      <div
                        key={material.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-2 rounded ${
                              material.type === "pdf"
                                ? "bg-red-100 text-red-600"
                                : material.type === "doc" || material.type === "docx"
                                  ? "bg-blue-100 text-blue-600"
                                  : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {material.type === "pdf"
                              ? "📄"
                              : material.type === "doc" || material.type === "docx"
                                ? "📝"
                                : "📎"}
                          </div>
                          <div>
                            <p className="font-medium">{material.name}</p>
                            <a
                              href={material.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-blue-500 hover:underline"
                            >
                              View file
                            </a>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeMaterial(material.id)}
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings">
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Publish Status</h4>
                  <p className="text-sm text-gray-600">
                    {lesson.isPublished
                      ? "This lesson is published and visible to students"
                      : "This lesson is in draft mode"}
                  </p>
                </div>
                <Button
                  variant={lesson.isPublished ? "destructive" : "default"}
                  onClick={() => {
                    setLesson((prev) => ({
                      ...prev,
                      isPublished: !prev.isPublished,
                    }));
                    // API call to update publish status
                  }}
                >
                  {lesson.isPublished ? "Unpublish" : "Publish"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
```

## 📄 app\(dashboard)\instructor\courses\[courseId]\lessons\[lessonId]\page.tsx
```tsx
// app/(dashboard)/instructor/courses/[courseId]/lessons/[lessonId]/page.tsx
import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import LessonPlayer from "@/components/courses/lesson-player";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Edit, FileText, Clock, Eye, BarChart3, Loader2 } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StatCard from "@/components/dashboard/StatCard";

export const metadata: Metadata = {
  title: "Lesson Detail | Instructor - LearnHub LMS",
  description: "View lesson video, description, stats, and edit options.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

interface LessonPageProps {
  params: {
    courseId: string;
    lessonId: string;
  };
}

export default async function LessonDetailPage({ params }: LessonPageProps) {
  const session = await getServerSession(authOptions);

  if (!session || (session.user.role !== "INSTRUCTOR" && session.user.role !== "ADMIN")) {
    redirect("/login");
  }

  const { courseId, lessonId } = params;

  // Real Prisma fetch — only own course (instructor) or any (admin)
  const lesson = await prisma.lesson.findUnique({
    where: {
      id: lessonId,
      course: {
        id: courseId,
        instructorId: session.user.role === "ADMIN" ? undefined : session.user.id,
      },
    },
    include: {
      course: {
        select: {
          title: true,
          thumbnail: true,
        },
      },
      progress: {
        select: {
          completed: true,
        },
      },
    },
  });

  if (!lesson) {
    redirect("/instructor/courses");
  }

  // Safe stats calculation (progress is array → count completed)
  const progressRecords = lesson.progress || [];
  const views = progressRecords.length;
  const completedCount = progressRecords.filter((p) => p.completed).length;
  const completionRate = views > 0 ? Math.round((completedCount / views) * 100) + "%" : "0%";

  // Materials field does not exist in your schema → comment out or handle as empty
  // If you later add materials to Lesson model (e.g. Json or String[]), uncomment:
  // const materials = Array.isArray(lesson.materials) ? lesson.materials : [];

  return (
    <DashboardLayout
      title={lesson.title}
      description={`Lesson in ${lesson.course.title}`}
    >
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-6">
          <Link href={`/instructor/courses/${courseId}/edit`}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Course Edit
          </Link>
        </Button>

        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              {lesson.title}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Lesson ID: {lessonId} • Duration:{" "}
              {lesson.duration
                ? `${Math.floor(lesson.duration / 60)}:${(lesson.duration % 60)
                    .toString()
                    .padStart(2, "0")}`
                : "Not set"}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="outline">
              <Link href={`/instructor/courses/${courseId}/lessons/${lessonId}/edit`}>
                <Edit className="mr-2 h-4 w-4" />
                Edit Lesson
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Video + Description */}
        <div className="lg:col-span-2 space-y-8">
          <div className="rounded-xl overflow-hidden shadow-2xl bg-black aspect-video">
            <Suspense fallback={<div className="h-full flex items-center justify-center"><Loader2 className="h-12 w-12 animate-spin text-primary" /></div>}>
              <LessonPlayer
                videoUrl={lesson.videoUrl || ""}
                title={lesson.title}
                posterUrl={lesson.course.thumbnail || undefined}
                onTimeUpdate={(time) => console.log("Watched time:", time)}
              />
            </Suspense>
          </div>

          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle>Description & Notes</CardTitle>
            </CardHeader>
            <CardContent className="prose dark:prose-invert max-w-none">
              <p>{lesson.description || "No description provided."}</p>
              {/* Materials block removed because field does not exist in your schema */}
              {/* If you add materials later, insert it here */}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle>Lesson Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                <span className="text-gray-700 dark:text-gray-300">
                  Duration:{" "}
                  {lesson.duration
                    ? `${Math.floor(lesson.duration / 60)}:${(lesson.duration % 60)
                        .toString()
                        .padStart(2, "0")}`
                    : "Not set"}
                </span>
              </div>

              {/* Materials info removed because field does not exist */}
            </CardContent>
          </Card>

          {/* Stats */}
          <StatCard
            title="Student Views"
            value={views.toLocaleString()}
            icon={<Eye className="h-6 w-6" />}
            description="Total views this month"
            trend="up"
            trendValue="+18%"
          />
          <StatCard
            title="Completion Rate"
            value={completionRate}
            icon={<BarChart3 className="h-6 w-6" />}
            description="Students who finished"
            variant="success"
          />
        </div>
      </div>
    </DashboardLayout>
  );
}
```

## 📄 app\(dashboard)\instructor\courses\[courseId]\page.tsx
```tsx
// app/(dashboard)/instructor/courses/[courseId]/page.tsx
import type { Metadata, Viewport } from "next";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import StatCard from "@/components/dashboard/StatCard";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Edit, BarChart2, DollarSign, Users, Star, TrendingUp } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Props {
  params: { courseId: string };
}

export const metadata: Metadata = {
  title: "Course Overview | Instructor - LearnHub LMS",
  description: "Manage content, students, earnings, and performance for this course.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function CourseDetailPage({ params }: Props) {
  const { courseId } = params;

  // In production: Fetch real course data from API
  // const course = await fetchCourse(courseId);
  // const title = course.title || "Untitled Course";

  const mockCourse = {
    title: "Next.js Masterclass",
    enrolledStudents: 128,
    totalEarnings: 2450,
    averageRating: "4.8 / 5",
    completionRate: "76%",
  };

  return (
    <DashboardLayout
      title="Course Overview"
      description="Manage content, students, earnings, and performance for this course."
    >
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/instructor/courses">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Courses
          </Link>
        </Button>

        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              {mockCourse.title}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Course ID: {courseId}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="outline">
              <Link href={`/instructor/courses/${courseId}/edit`}>
                <Edit className="mr-2 h-4 w-4" />
                Edit Course
              </Link>
            </Button>
            <Button variant="outline">
              <BarChart2 className="mr-2 h-4 w-4" />
              Analytics
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <StatCard
          title="Enrolled Students"
          value={mockCourse.enrolledStudents.toLocaleString()}
          icon={<Users className="h-6 w-6" />}
        />
        <StatCard
          title="Total Earnings"
          value={`$${mockCourse.totalEarnings.toLocaleString()}`}
          icon={<DollarSign className="h-6 w-6" />}
          trend="up"
          trendValue="+12% this month"
        />
        <StatCard
          title="Average Rating"
          value={mockCourse.averageRating}
          icon={<Star className="h-6 w-6 text-yellow-500" />}
        />
        <StatCard
          title="Completion Rate"
          value={mockCourse.completionRate}
          icon={<TrendingUp className="h-6 w-6 text-green-600" />}
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-none shadow-lg hover:shadow-xl transition-all">
          <CardHeader>
            <CardTitle>Lessons & Curriculum</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Manage lessons, videos, materials, quizzes, and order.
            </p>
            <Button asChild className="w-full">
              <Link href={`/instructor/courses/${courseId}/lessons`}>
                View & Manage Lessons
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg hover:shadow-xl transition-all">
          <CardHeader>
            <CardTitle>Course Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Update pricing, thumbnail, publish status, SEO, and more.
            </p>
            <Button asChild variant="outline" className="w-full">
              <Link href={`/instructor/courses/${courseId}/edit`}>
                Edit Course Settings
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
```

## 📄 app\(dashboard)\instructor\page.tsx
```tsx
// app/(dashboard)/instructor/page.tsx
import type { Metadata } from "next";
import DashboardLayout from "@/components/layout/dashboard-layout";
import { Button } from "@/components/ui/button";
import { BookOpen, DollarSign, Users, PlusCircle } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Instructor Dashboard | LearnHub LMS",
  description: "Manage your courses, track earnings, and view student progress.",
};

export default function InstructorDashboardPage() {
  // Mock stats (replace with real API fetch in production)
  const stats = {
    activeCourses: 4,
    totalStudents: 320,
    monthlyEarnings: 1245,
  };

  return (
    <DashboardLayout>
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Active Courses</p>
              <p className="text-3xl font-bold mt-1">{stats.activeCourses}</p>
            </div>
            <BookOpen className="h-10 w-10 text-blue-600 dark:text-blue-400 opacity-30" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Students</p>
              <p className="text-3xl font-bold mt-1">{stats.totalStudents.toLocaleString()}</p>
            </div>
            <Users className="h-10 w-10 text-green-600 dark:text-green-400 opacity-30" />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">This Month Earnings</p>
              <p className="text-3xl font-bold mt-1">${stats.monthlyEarnings.toLocaleString()}</p>
            </div>
            <DollarSign className="h-10 w-10 text-purple-600 dark:text-purple-400 opacity-30" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-8">
          <h3 className="text-xl font-semibold mb-4">Create New Course</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Start sharing your knowledge with students worldwide.
          </p>
          <Button size="lg" asChild className="w-full">
            <Link href="/instructor/courses/create">
              <PlusCircle className="mr-2 h-5 w-5" />
              Create Course
            </Link>
          </Button>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-8">
          <h3 className="text-xl font-semibold mb-4">Manage Existing Courses</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Edit lessons, update content, track student progress.
          </p>
          <Button variant="outline" size="lg" asChild className="w-full">
            <Link href="/instructor/courses">
              View My Courses
            </Link>
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
```

## 📄 app\(dashboard)\layout.tsx
```tsx
// app/(dashboard)/layout.tsx
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, LogOut, LayoutDashboard, BookOpen, Users, Settings, DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";
import { cookies } from "next/headers";

export const dynamic = 'force-dynamic';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = cookies(); // force dynamic
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect("/login");
  }

  const role = session.user.role as "ADMIN" | "INSTRUCTOR" | "STUDENT";

  // Role-based redirect to correct URL (this fixes 404)
  if (role === "STUDENT") {
    redirect("/student");
  } else if (role === "INSTRUCTOR") {
    redirect("/instructor");
  } else if (role === "ADMIN") {
    redirect("/admin");
  }

  const isAdmin = role === "ADMIN";
  const isInstructor = role === "INSTRUCTOR";

  // Navigation items
  const navItems = [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/courses", label: "Courses", icon: BookOpen },
    ...(isAdmin
      ? [
          { href: "/admin/users", label: "Users", icon: Users },
          { href: "/admin/courses", label: "Pending Courses", icon: BookOpen },
        ]
      : []),
    ...(isInstructor
      ? [{ href: "/instructor/earnings", label: "Earnings", icon: DollarSign }]
      : []),
    { href: "/dashboard/settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-72 lg:border-r lg:bg-card lg:shadow-sm">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {isAdmin ? "Admin" : isInstructor ? "Instructor" : "Student"} Panel
          </p>
        </div>

        <nav className="flex-1 p-6 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                "hover:bg-accent hover:text-accent-foreground",
                "text-muted-foreground"
              )}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* User Section */}
        <div className="p-6 border-t">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="w-full justify-start gap-3 h-auto py-4">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={session.user.image || undefined} alt={session.user.name || ""} />
                  <AvatarFallback>
                    {session.user.name?.[0] || session.user.email?.[0] || "?"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col items-start text-left">
                  <span className="font-medium">{session.user.name || "User"}</span>
                  <span className="text-xs text-muted-foreground truncate max-w-[180px]">
                    {session.user.email}
                  </span>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/profile" className="flex items-center">
                  <Users className="mr-2 h-4 w-4" />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive cursor-pointer"
                onClick={async () => {
                  await fetch("/api/auth/signout", { method: "POST" });
                  window.location.href = "/";
                }}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="fixed top-4 left-4 z-50">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 p-0">
            <div className="flex flex-col h-full">
              <div className="p-6 border-b">
                <h2 className="text-2xl font-bold">Dashboard</h2>
              </div>
              <nav className="flex-1 p-6 space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-accent"
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </nav>
              {/* Mobile User Section */}
              <div className="p-6 border-t">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={session.user.image || undefined} alt={session.user.name || ""} />
                    <AvatarFallback>{session.user.name?.[0] || "?"}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{session.user.name || "User"}</p>
                    <p className="text-sm text-muted-foreground truncate">{session.user.email}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  className="w-full justify-start mt-4 text-destructive"
                  onClick={async () => {
                    await fetch("/api/auth/signout", { method: "POST" });
                    window.location.href = "/";
                  }}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 bg-background overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
```

## 📄 app\(dashboard)\student\page.tsx
```tsx
// // app/(dashboard)/student/page.tsx
// import { getServerSession } from "next-auth";
// import { redirect } from "next/navigation";
// import { authOptions } from "@/lib/auth";
// import { prisma } from "@/lib/prisma";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// import { Progress } from "@/components/ui/progress";
// import { Button } from "@/components/ui/button";
// import { BookOpen, Clock, Trophy, TrendingUp } from "lucide-react";
// import Link from "next/link";
// import DashboardLayout from "@/components/dashboard/DashboardLayout"; // ← FIXED IMPORT

// export default async function StudentDashboard() {
//   const session = await getServerSession(authOptions);

//   if (!session?.user) {
//     redirect("/login");
//   }

//   if (session.user.role !== "STUDENT") {
//     redirect("/");
//   }

//   const [enrolledCourses, recommendedCourses] = await Promise.all([
//     prisma.enrollment.findMany({
//       where: { userId: session.user.id },
//       include: {
//         course: {
//           include: {
//             instructor: { select: { name: true } },
//             _count: { select: { lessons: true } },
//           },
//         },
//       },
//       orderBy: { enrolledAt: "desc" },
//     }),

//     prisma.course.findMany({
//       where: { published: true },
//       include: {
//         instructor: { select: { name: true } },
//         _count: { select: { enrollments: true, lessons: true } },
//       },
//       orderBy: { enrollments: { _count: "desc" } },
//       take: 6,
//     }),
//   ]);

//   const totalCompleted = enrolledCourses.filter((e) => (e.progress ?? 0) === 100).length;
//   const inProgress = enrolledCourses.filter((e) => {
//     const prog = e.progress ?? 0;
//     return prog > 0 && prog < 100;
//   }).length;

//   const averageProgress = enrolledCourses.length > 0
//     ? enrolledCourses.reduce((acc, e) => acc + (e.progress ?? 0), 0) / enrolledCourses.length
//     : 0;

//   return (
//     <DashboardLayout title="Student Dashboard" description="Your learning overview">
//       <div className="container mx-auto px-4 py-8">
//         {/* Welcome & Stats */}
//         <div className="mb-10">
//           <h1 className="text-3xl font-bold mb-2">
//             Welcome back, {session.user.name?.split(" ")[0] || "Student"}! 👋
//           </h1>
//           <p className="text-muted-foreground">Here's your learning overview</p>
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">Enrolled Courses</CardTitle>
//               <BookOpen className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">{enrolledCourses.length}</div>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">In Progress</CardTitle>
//               <Clock className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">{inProgress}</div>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">Completed</CardTitle>
//               <Trophy className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">{totalCompleted}</div>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">Average Progress</CardTitle>
//               <TrendingUp className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">{averageProgress.toFixed(0)}%</div>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Enrolled Courses */}
//         <section className="mb-12">
//           <h2 className="text-2xl font-bold mb-6">My Courses</h2>

//           {enrolledCourses.length === 0 ? (
//             <Card>
//               <CardContent className="text-center py-12">
//                 <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
//                 <h3 className="text-lg font-medium mb-2">No courses yet</h3>
//                 <p className="text-muted-foreground mb-6">
//                   Start exploring and enroll in your first course!
//                 </p>
//                 <Button asChild size="lg">
//                   <Link href="/courses">Browse Courses</Link>
//                 </Button>
//               </CardContent>
//             </Card>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {enrolledCourses.map((enrollment) => {
//                 const course = enrollment.course;
//                 const progress = enrollment.progress ?? 0;

//                 return (
//                   <Link key={enrollment.id} href={`/learn/${course.id}`}>
//                     <Card className="hover:shadow-lg transition-all cursor-pointer overflow-hidden h-full flex flex-col">
//                       <div className="aspect-video relative bg-muted">
//                         {course.thumbnail ? (
//                           <img
//                             src={course.thumbnail}
//                             alt={course.title}
//                             className="w-full h-full object-cover"
//                           />
//                         ) : (
//                           <div className="flex items-center justify-center h-full">
//                             <BookOpen className="h-12 w-12 text-muted-foreground" />
//                           </div>
//                         )}
//                         <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
//                           <Progress value={progress} className="h-2" />
//                           <p className="text-xs text-white mt-1">{progress}% complete</p>
//                         </div>
//                       </div>

//                       <CardHeader className="pb-2">
//                         <CardTitle className="line-clamp-2 text-lg">{course.title}</CardTitle>
//                         <CardDescription className="line-clamp-1">
//                           {course.instructor?.name ?? "Unknown Instructor"}
//                         </CardDescription>
//                       </CardHeader>

//                       <CardContent className="pt-0 flex-grow flex flex-col justify-between">
//                         <div className="text-sm text-muted-foreground">
//                           {course._count.lessons} lessons
//                         </div>
//                       </CardContent>
//                     </Card>
//                   </Link>
//                 );
//               })}
//             </div>
//           )}
//         </section>

//         {/* Recommended Courses */}
//         <section>
//           <h2 className="text-2xl font-bold mb-6">Recommended for You</h2>

//           {recommendedCourses.length === 0 ? (
//             <p className="text-muted-foreground text-center py-8">
//               No recommendations available yet.
//             </p>
//           ) : (
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//               {recommendedCourses.map((course) => (
//                 <Link key={course.id} href={`/courses/${course.id}`}>
//                   <Card className="hover:shadow-lg transition-all cursor-pointer overflow-hidden h-full flex flex-col">
//                     <div className="aspect-video relative bg-muted">
//                       {course.thumbnail ? (
//                         <img
//                           src={course.thumbnail}
//                           alt={course.title}
//                           className="w-full h-full object-cover"
//                         />
//                       ) : (
//                         <div className="flex items-center justify-center h-full">
//                           <BookOpen className="h-12 w-12 text-muted-foreground" />
//                         </div>
//                       )}
//                     </div>

//                     <CardHeader className="pb-2">
//                       <CardTitle className="line-clamp-2 text-base">{course.title}</CardTitle>
//                       <CardDescription className="line-clamp-1">
//                         {course.instructor?.name ?? "Unknown Instructor"}
//                       </CardDescription>
//                     </CardHeader>

//                     <CardContent className="pt-0 text-sm text-muted-foreground">
//                       {course._count.enrollments} students • {course._count.lessons} lessons
//                     </CardContent>
//                   </Card>
//                 </Link>
//               ))}
//             </div>
//           )}
//         </section>
//       </div>
//     </DashboardLayout>
//   );
// }

// app/(dashboard)/student/page.tsx
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { BookOpen, Clock, Trophy, TrendingUp } from "lucide-react";
import Link from "next/link";
import DashboardLayout from "@/components/layout/dashboard-layout"; // ← correct import

export default async function StudentDashboard() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  if (session.user.role !== "STUDENT") {
    redirect("/");
  }

  const [enrolledCourses, recommendedCourses] = await Promise.all([
    prisma.enrollment.findMany({
      where: { userId: session.user.id },
      include: {
        course: {
          include: {
            instructor: { select: { name: true } },
            _count: { select: { lessons: true } },
          },
        },
      },
      orderBy: { enrolledAt: "desc" },
    }),

    prisma.course.findMany({
      where: { published: true },
      include: {
        instructor: { select: { name: true } },
        _count: { select: { enrollments: true, lessons: true } },
      },
      orderBy: { enrollments: { _count: "desc" } },
      take: 6,
    }),
  ]);

  const totalCompleted = enrolledCourses.filter((e) => (e.progress ?? 0) === 100).length;
  const inProgress = enrolledCourses.filter((e) => {
    const prog = e.progress ?? 0;
    return prog > 0 && prog < 100;
  }).length;

  const averageProgress = enrolledCourses.length > 0
    ? enrolledCourses.reduce((acc, e) => acc + (e.progress ?? 0), 0) / enrolledCourses.length
    : 0;

  return (
    <DashboardLayout>
      <div className="container mx-auto px-4 py-8">
        {/* Welcome & Stats */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {session.user.name?.split(" ")[0] || "Student"}! 👋
          </h1>
          <p className="text-muted-foreground">Here's your learning overview</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Enrolled Courses</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{enrolledCourses.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">In Progress</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{inProgress}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalCompleted}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Progress</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{averageProgress.toFixed(0)}%</div>
            </CardContent>
          </Card>
        </div>

        {/* Enrolled Courses */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">My Courses</h2>

          {enrolledCourses.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <BookOpen className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No courses yet</h3>
                <p className="text-muted-foreground mb-6">
                  Start exploring and enroll in your first course!
                </p>
                <Button asChild size="lg">
                  <Link href="/courses">Browse Courses</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrolledCourses.map((enrollment) => {
                const course = enrollment.course;
                const progress = enrollment.progress ?? 0;

                return (
                  <Link key={enrollment.id} href={`/learn/${course.id}`}>
                    <Card className="hover:shadow-lg transition-all cursor-pointer overflow-hidden h-full flex flex-col">
                      <div className="aspect-video relative bg-muted">
                        {course.thumbnail ? (
                          <img
                            src={course.thumbnail}
                            alt={course.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="flex items-center justify-center h-full">
                            <BookOpen className="h-12 w-12 text-muted-foreground" />
                          </div>
                        )}
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                          <Progress value={progress} className="h-2" />
                          <p className="text-xs text-white mt-1">{progress}% complete</p>
                        </div>
                      </div>

                      <CardHeader className="pb-2">
                        <CardTitle className="line-clamp-2 text-lg">{course.title}</CardTitle>
                        <CardDescription className="line-clamp-1">
                          {course.instructor?.name ?? "Unknown Instructor"}
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="pt-0 flex-grow flex flex-col justify-between">
                        <div className="text-sm text-muted-foreground">
                          {course._count.lessons} lessons
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* Recommended Courses */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Recommended for You</h2>

          {recommendedCourses.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No recommendations available yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {recommendedCourses.map((course) => (
                <Link key={course.id} href={`/courses/${course.id}`}>
                  <Card className="hover:shadow-lg transition-all cursor-pointer overflow-hidden h-full flex flex-col">
                    <div className="aspect-video relative bg-muted">
                      {course.thumbnail ? (
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <BookOpen className="h-12 w-12 text-muted-foreground" />
                        </div>
                      )}
                    </div>

                    <CardHeader className="pb-2">
                      <CardTitle className="line-clamp-2 text-base">{course.title}</CardTitle>
                      <CardDescription className="line-clamp-1">
                        {course.instructor?.name ?? "Unknown Instructor"}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="pt-0 text-sm text-muted-foreground">
                      {course._count.enrollments} students • {course._count.lessons} lessons
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </DashboardLayout>
  );
}
```

## 📄 app\about\page.tsx
```tsx
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, BookOpen, Award, Globe, Zap, GraduationCap, MapPin, Clock, TrendingUp, Verified } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About LearnHub | Nepal's #1 LMS Platform",
  description: "LearnHub Nepal - Connecting Kathmandu instructors with learners across Nepal & worldwide. eSewa payments, Nepali courses, lifetime access.",
  openGraph: {
    title: "About LearnHub Nepal LMS",
    description: "Proudly serving Nepal with quality online education since 2024",
    images: ["https://plus.unsplash.com/premium_vector-1682298728195-eed44def23a5?q=80&w=1028&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"],
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-emerald-50">
      {/* Nepal Hero Section - Diverse Students Learning */}
      <section className="relative py-16 sm:py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,theme(colors.primary/0.3)_0%,transparent_50%)]" />
        <div className="container relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-2 items-center gap-12 lg:gap-16">
            {/* Hero Content */}
            <div className="lg:order-2 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-emerald-500/80 text-white px-5 py-2 rounded-full mb-8 shadow-lg">
                <MapPin className="h-4 w-4" />
                <span className="text-sm font-semibold tracking-wide uppercase">Made in Kathmandu, Nepal</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black bg-gradient-to-r from-gray-900 via-indigo-900 to-emerald-700 bg-clip-text text-transparent mb-6 leading-tight">
                Nepal's Learning Revolution
              </h1>
              <p className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground mb-10 max-w-lg lg:max-w-none leading-relaxed">
                Quality education powered by eSewa, taught by Kathmandu experts, accessible to every Nepali learner
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" className="text-lg px-8 h-14 shadow-xl" asChild>
                  <Link href="/courses">Start Learning</Link>
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 h-14 border-2 shadow-lg" asChild>
                  <Link href="/instructor">Teach on LearnHub</Link>
                </Button>
              </div>
            </div>
            {/* Hero Image - Students studying together */}
            <div className="relative lg:order-1 h-80 sm:h-96 lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://plus.unsplash.com/premium_vector-1682298728195-eed44def23a5?q=80&w=1028&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Nepali students learning together on LearnHub LMS"
                width={1200}
                height={800}
                className="object-cover hover:scale-105 transition-transform duration-500"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Nepal - Professional Team Collaboration */}
      <section className="py-20 lg:py-28 bg-white/50">
        <div className="container px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-indigo-900 to-emerald-700 bg-clip-text text-transparent mb-6">
              Our Nepal Mission
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Bridging Kathmandu expertise with nationwide learning opportunities
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Card className="p-4 border-0 shadow-xl bg-gradient-to-br from-indigo-500/5 backdrop-blur-sm hover:shadow-2xl transition-all">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold flex items-center gap-3 text-indigo-900">
                    <GraduationCap className="h-10 w-10 text-primary" />
                    Democratize Nepal Education
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 pt-2">
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Connect Kathmandu's top instructors with students from Pokhara, Biratnagar, Nepalgunj, and beyond. 
                    eSewa payments make learning accessible to every Nepali.
                  </p>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div className="flex items-center gap-2 text-sm">
                      <Verified className="h-4 w-4 text-emerald-500" />
                      <span>Nepali + English</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-emerald-500" />
                      <span>Lifetime Access</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="relative h-80 lg:h-96 rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://plus.unsplash.com/premium_vector-1682310990227-03ea59ce77ff?q=80&w=1104&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="LearnHub Nepal team collaboration in Kathmandu"
                width={800}
                height={600}
                className="object-cover border border-r-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Rest of the page remains exactly the same... */}
      {/* LMS Features Grid */}
      <section className="py-20 lg:py-28">
        <div className="container px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="pl-52 text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-900 to-indigo-900 bg-clip-text text-transparent mb-6">
              Why Nepal Chooses LearnHub
            </h2>
          </div>
          <div className="pl-52 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {[
              {
                icon: BookOpen,
                title: "200+ Nepal Courses",
                desc: "IT, Language, Business, + Civil Service prep in Nepali/English",
                stats: "50K+ enrollments"
              },
              {
                icon: TrendingUp,
                title: "eSewa & Khalti Ready",
                desc: "Instant payments, no forex fees, works everywhere in Nepal",
                stats: "98% success rate"
              },
              {
                icon: Users,
                title: "50+ Kathmandu Instructors",
                desc: "Real experts teaching real skills for Nepal job market",
                stats: "4.8⭐ average"
              },
              {
                icon: Award,
                title: "Govt-Recognized Certificates",
                desc: "Valid for Nepal jobs + international opportunities",
                stats: "10K+ issued"
              },
              {
                icon: Zap,
                title: "Mobile-First Nepal",
                desc: "Perfect on NTC/Ncell 4G, offline download support",
                stats: "90% mobile users"
              },
              {
                icon: Globe,
                title: "Nepal to Worldwide",
                desc: "Global courses with local support in NPT timezone",
                stats: "25+ countries"
              }
            ].map((feature, i) => (
              <Card key={i} className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group h-full bg-white/80 backdrop-blur-sm">
                <CardHeader className="text-center pb-4">
                  <div className="w-20 h-20 mx-auto mb-6 p-5 bg-gradient-to-br from-primary to-emerald-500 rounded-2xl group-hover:scale-110 transition-all duration-300 shadow-lg">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center pt-0">
                  <p className="text-muted-foreground mb-4 leading-relaxed">{feature.desc}</p>
                  <div className="text-2xl font-bold text-primary">{feature.stats}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Nepal Stats */}
      <section className="py-20 px-52 lg:py-28 bg-gradient-to-b from-emerald-50 to-indigo-50">
        <div className="container px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Nepal Impact 2026
            </h2>
            <p className="text-xl text-muted-foreground">Proudly serving Bagmati Province and beyond</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: "15K+", label: "Nepali Learners" },
              { num: "250+", label: "Local Courses" },
              { num: "75+", label: "KTM Instructors" },
              { num: "500K+", label: "NPT Lessons" }
            ].map((stat, i) => (
              <div key={i} className="group">
                <div className="text-4xl sm:text-5xl lg:text-6xl font-black bg-gradient-to-r from-emerald-600 to-primary bg-clip-text text-transparent mb-3 group-hover:scale-105 transition-all">
                  {stat.num}
                </div>
                <p className="text-lg font-semibold text-muted-foreground tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nepal CTA */}
      <section className="py-20 lg:py-28 bg-gradient-to-r from-indigo-600 via-primary to-emerald-600">
        <div className="container px-4 sm:px-6 lg:px-8 text-center text-white">
          <GraduationCap className="h-20 w-20 mx-auto mb-8 opacity-80" />
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6 drop-shadow-lg">
            Join Nepal's Learning Future
          </h2>
          <p className="text-xl sm:text-2xl mb-12 max-w-3xl mx-auto opacity-90 leading-relaxed">
            Start with eSewa, learn from Kathmandu, succeed worldwide
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center max-w-2xl mx-auto">
            <Button size="lg" variant="secondary" className="text-lg px-12 h-16 shadow-2xl" asChild>
              <Link href="/courses">Browse Courses</Link>
            </Button>
            <Button size="lg" className="text-lg px-12 h-16 shadow-2xl bg-white/20 backdrop-blur-sm border-2 border-white/40 hover:bg-white/30" asChild>
              <Link href="/contact">Contact Kathmandu Team</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
```

## 📄 app\api\admin\courses\[courseId]\publish\route.ts
```typescript
// app/api/admin/courses/[courseId]/publish/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> },
) {
  try {
    // 1. Authenticate and authorize (must be ADMIN)
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Await dynamic route params (required in Next.js 15+)
    const { courseId } = await params;

    if (!courseId) {
      return NextResponse.json({ error: "Course ID is required" }, { status: 400 });
    }

    // 3. Parse request body
    const body = await request.json();
    const { published } = body;

    if (typeof published !== "boolean") {
      return NextResponse.json({ error: "Published field must be a boolean" }, { status: 400 });
    }

    // 4. Update the course publish status
    const updatedCourse = await prisma.course.update({
      where: { id: courseId },
      data: { published },
      select: {
        id: true,
        title: true,
        published: true,
        updatedAt: true,
        // Include any other fields you want to return
      },
    });

    // 5. Success response
    return NextResponse.json(updatedCourse, { status: 200 });
  } catch (error: any) {
    console.error("Error toggling course publish status:", error);

    // Handle Prisma not found error
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    return NextResponse.json({ error: "Failed to update course publish status" }, { status: 500 });
  }
}

// Optional: If you want to support other methods (e.g., GET to check status)
// export async function GET(
//   request: NextRequest,
//   { params }: { params: Promise<{ courseId: string }> }
// ) {
//   // Similar structure...
// }
```

## 📄 app\api\admin\courses\[courseId]\route.ts
```typescript
// app/api/admin/courses/[courseId]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> },
) {
  try {
    // 1. Authenticate and authorize (ADMIN only)
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Await the dynamic params (required in Next.js 15+)
    const { courseId } = await params;

    if (!courseId) {
      return NextResponse.json({ error: "Course ID is required" }, { status: 400 });
    }

    // 3. Delete the course
    // Note: Prisma will automatically fail if the course doesn't exist (P2025)
    await prisma.course.delete({
      where: { id: courseId },
    });

    // 4. Success response
    return NextResponse.json(
      { success: true, message: "Course deleted successfully" },
      { status: 200 },
    );
  } catch (error: any) {
    console.error("Error deleting course:", error);

    // Handle case where course is not found
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    // Generic server error
    return NextResponse.json({ error: "Failed to delete course" }, { status: 500 });
  }
}

// Optional: Add GET if you want to fetch a single course for admin view/edit
// export async function GET(
//   request: NextRequest,
//   { params }: { params: Promise<{ courseId: string }> }
// ) {
//   // Similar pattern...
// }
```

## 📄 app\api\admin\stats\route.ts
```typescript
// app/api/admin/stats/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

// GET /api/admin/stats - Get platform analytics
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const timeframe = searchParams.get("timeframe") || "month";

    const now = new Date();
    let startDate = new Date();

    switch (timeframe) {
      case "day":
        startDate.setDate(now.getDate() - 1);
        break;
      case "week":
        startDate.setDate(now.getDate() - 7);
        break;
      case "month":
        startDate.setMonth(now.getMonth() - 1);
        break;
      case "year":
        startDate.setFullYear(now.getFullYear() - 1);
        break;
    }

    // Get all stats in parallel
    const [userStats, courseStats, enrollmentStats, revenueStats, growthStats, topInstructors] =
      await Promise.all([
        // User stats
        prisma.user.groupBy({
          by: ["role"],
          _count: true,
        }),

        // Course stats
        prisma.course.groupBy({
          by: ["published"],
          _count: true,
        }),

        // Enrollment trends
        prisma.enrollment.groupBy({
          by: ["enrolledAt"],
          where: {
            enrolledAt: {
              gte: startDate,
            },
          },
          _count: true,
          orderBy: {
            enrolledAt: "asc",
          },
        }),

        // Revenue stats (simplified - should use actual payment data)
        prisma.course.aggregate({
          _sum: { price: true },
        }),

        // Growth stats (new users per period)
        prisma.user.groupBy({
          by: ["createdAt"],
          where: {
            createdAt: {
              gte: startDate,
            },
          },
          _count: true,
          orderBy: {
            createdAt: "asc",
          },
        }),

        // Top instructors by enrollments
        prisma.user.findMany({
          where: {
            role: "INSTRUCTOR",
          },
          include: {
            courses: {
              include: {
                _count: {
                  select: { enrollments: true },
                },
              },
            },
          },
          take: 5,
        }),
      ]);

    // Calculate totals
    const totalUsers = userStats.reduce((sum, stat) => sum + stat._count, 0);
    const totalCourses = courseStats.reduce((sum, stat) => sum + stat._count, 0);
    const publishedCourses = courseStats.find((stat) => stat.published)?._count || 0;
    const totalEnrollments = enrollmentStats.reduce((sum, stat) => sum + stat._count, 0);
    const totalRevenue = revenueStats._sum.price || 0;

    // Format growth data
    const userGrowth = growthStats.map((stat) => ({
      date: stat.createdAt,
      newUsers: stat._count,
    }));

    // Format top instructors
    const formattedTopInstructors = topInstructors
      .map((instructor) => {
        const totalEnrollments = instructor.courses.reduce(
          (sum, course) => sum + course._count.enrollments,
          0,
        );
        const totalRevenue = instructor.courses.reduce(
          (sum, course) => sum + course.price * course._count.enrollments,
          0,
        );

        return {
          id: instructor.id,
          name: instructor.name,
          email: instructor.email,
          totalCourses: instructor.courses.length,
          totalEnrollments,
          totalRevenue,
        };
      })
      .sort((a, b) => b.totalEnrollments - a.totalEnrollments);

    return NextResponse.json({
      overview: {
        totalUsers,
        totalCourses,
        publishedCourses,
        totalEnrollments,
        totalRevenue,
        completionRate: 0, // Would need to calculate from enrollment progress
      },
      userDistribution: userStats.reduce(
        (acc, stat) => ({
          ...acc,
          [stat.role.toLowerCase()]: stat._count,
        }),
        {},
      ),
      trends: {
        enrollments: enrollmentStats.map((stat) => ({
          date: stat.enrolledAt,
          count: stat._count,
        })),
        userGrowth,
      },
      topInstructors: formattedTopInstructors,
      recentActivity: {
        newUsers: userGrowth.slice(-5), // Last 5 periods
        newEnrollments: enrollmentStats.slice(-5),
      },
    });
  } catch (error) {
    console.error("Stats error:", error);
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}
```

## 📄 app\api\admin\users\role\route.ts
```typescript
// app/api/admin/users/role/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

// Updated schema with correct Zod v3+ syntax
const updateRoleSchema = z.object({
  userId: z.string().min(1, "User ID is required"),
  role: z.enum(["STUDENT", "INSTRUCTOR", "ADMIN"], {
    message: "Invalid role. Must be STUDENT, INSTRUCTOR, or ADMIN",
  }),
});

export async function PUT(request: NextRequest) {
  try {
    // 1. Authenticate and authorize (ADMIN only)
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Parse and validate request body
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const parseResult = updateRoleSchema.safeParse(body);

    if (!parseResult.success) {
      // Fixed: Use .issues instead of .errors
      const errorMessage = parseResult.error.issues[0]?.message || "Invalid input";

      return NextResponse.json({ error: errorMessage }, { status: 400 });
    }

    const { userId, role } = parseResult.data;

    // 3. Prevent admin from demoting themselves
    if (userId === session.user.id && role !== "ADMIN") {
      return NextResponse.json(
        { error: "Cannot remove ADMIN role from your own account" },
        { status: 403 },
      );
    }

    // 4. Update the user's role
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { role },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        image: true,
        isActive: true,
        updatedAt: true,
      },
    });

    // 5. Success response
    return NextResponse.json({
      success: true,
      message: "User role updated successfully",
      user: updatedUser,
    });
  } catch (error: any) {
    console.error("Error updating user role:", error);

    if (error.code === "P2025") {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ error: "Failed to update user role" }, { status: 500 });
  }
}
```

## 📄 app\api\admin\users\route.ts
```typescript
// app/api/admin/users/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth"; // Better: keep authOptions in lib
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";

// Validation schema for creating a user
const createUserSchema = z.object({
  email: z.string().email("Invalid email address"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  role: z.enum(["STUDENT", "INSTRUCTOR", "ADMIN"]).optional(),
  password: z.string().min(6, "Password must be at least 6 characters").optional(),
});

// GET: List users with filtering, search, and pagination
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const role = searchParams.get("role");
    const search = searchParams.get("search");
    const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "10")));
    const skip = (page - 1) * limit;

    const whereClause: any = {};
    if (role && ["STUDENT", "INSTRUCTOR", "ADMIN"].includes(role)) {
      whereClause.role = role;
    }
    if (search) {
      whereClause.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
      ];
    }

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where: whereClause,
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          image: true,
          isActive: true,
          createdAt: true,
          _count: {
            select: {
              courses: true,
              enrollments: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.user.count({ where: whereClause }),
    ]);

    return NextResponse.json({
      users,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1,
      },
    });
  } catch (error: any) {
    console.error("Error fetching users:", error);
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 });
  }
}

// POST: Create a new user (Admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const parseResult = createUserSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        { error: parseResult.error.issues[0]?.message || "Invalid input" },
        { status: 400 },
      );
    }

    const { email, name, role = "STUDENT", password } = parseResult.data;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: "User with this email already exists" }, { status: 409 });
    }

    // Hash password if provided
    const hashedPassword = password ? await bcrypt.hash(password, 12) : undefined;

    const newUser = await prisma.user.create({
      data: {
        email,
        name,
        role,
        password: hashedPassword,
        emailVerified: password ? null : new Date(), // Auto-verify if no password (e.g., OAuth later)
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        image: true,
        isActive: true,
        createdAt: true,
      },
    });

    return NextResponse.json(newUser, { status: 201 });
  } catch (error: any) {
    console.error("Error creating user:", error);
    if (error.code === "P2002") {
      return NextResponse.json({ error: "Email already in use" }, { status: 409 });
    }
    return NextResponse.json({ error: "Failed to create user" }, { status: 500 });
  }
}
```

## 📄 app\api\admin\users\[userId]\route.ts
```typescript
// app/api/admin/users/[userId]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

// GET: Fetch single user details (for admin)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> },
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { userId } = await params;

    if (!userId) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        image: true,
        bio: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
        // Instructor courses
        courses: {
          select: {
            id: true,
            title: true,
            published: true,
            _count: {
              select: { enrollments: true },
            },
          },
        },
        // Student enrollments
        enrollments: {
          include: {
            course: {
              select: {
                id: true,
                title: true,
                instructor: {
                  select: { name: true },
                },
              },
            },
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (error: any) {
    console.error("Error fetching user:", error);
    if (error.code === "P2025") {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    return NextResponse.json({ error: "Failed to fetch user" }, { status: 500 });
  }
}

// PUT: Update user (name, email, role, password, isActive)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> },
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { userId } = await params;

    if (!userId) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 });
    }

    const body = await request.json();
    const { name, email, role, password, isActive } = body;

    const updateData: any = {};

    if (name !== undefined) updateData.name = name;
    if (email !== undefined) updateData.email = email;
    if (role !== undefined) updateData.role = role;
    if (typeof isActive === "boolean") updateData.isActive = isActive;
    if (password && password.trim() !== "") {
      updateData.password = await bcrypt.hash(password, 10);
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json({ error: "No fields to update" }, { status: 400 });
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        image: true,
        bio: true,
        updatedAt: true,
      },
    });

    return NextResponse.json(updatedUser);
  } catch (error: any) {
    console.error("Error updating user:", error);

    if (error.code === "P2025") {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    if (error.code === "P2002") {
      return NextResponse.json({ error: "Email already in use" }, { status: 409 });
    }

    return NextResponse.json({ error: "Failed to update user" }, { status: 500 });
  }
}

// DELETE: Delete user (with self-delete protection)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> },
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { userId } = await params;

    if (!userId) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 });
    }

    // Prevent admin from deleting their own account
    if (userId === session.user.id) {
      return NextResponse.json({ error: "Cannot delete your own account" }, { status: 403 });
    }

    await prisma.user.delete({
      where: { id: userId },
    });

    return NextResponse.json(
      { success: true, message: "User deleted successfully" },
      { status: 200 },
    );
  } catch (error: any) {
    console.error("Error deleting user:", error);

    if (error.code === "P2025") {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ error: "Failed to delete user" }, { status: 500 });
  }
}
```

## 📄 app\api\ai\tutor\route.ts
```typescript
// app/api/ai/tutor/route.ts
import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY!);

export async function POST(req: NextRequest) {
  try {
    const { messages, lessonTitle, courseTitle } = await req.json();

    if (!messages || messages.length === 0) {
      return NextResponse.json({ error: "No messages provided" }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Create a system prompt for context
    const systemPrompt = `You are an expert AI Tutor for the course "${courseTitle}".  
The current lesson is "${lessonTitle}".  
Be helpful, clear, and encouraging. Use examples when possible. Stay on topic.`;

    // Format messages for Gemini
    const chatMessages = [
      { role: "user", parts: [{ text: systemPrompt }] },
      ...messages.map((m: any) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }],
      })),
    ];

    const result = await model.generateContentStream({
      contents: chatMessages,
    });

    // Stream response
    const stream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        for await (const chunk of result.stream) {
          const text = chunk.text();
          if (text) {
            controller.enqueue(encoder.encode(text));
          }
        }
        controller.close();
      },
    });

    return new NextResponse(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
      },
    });
  } catch (error: any) {
    console.error("Gemini API error:", error);
    return NextResponse.json(
      { error: "Failed to generate response", details: error.message },
      { status: 500 },
    );
  }
}
```

## 📄 app\api\auth\forgot-password\route.ts
```typescript
// app/api/auth/forgot-password/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/email";
import crypto from "crypto";
import { z } from "zod";

const schema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = schema.parse(body);

    const user = await prisma.user.findUnique({ where: { email } });

    // Always return success (security: don't leak if email exists)
    if (!user) {
      return NextResponse.json(
        {
          success: true,
          message: "If the email exists, a reset link has been sent.",
        },
        { status: 200 },
      );
    }

    // Generate secure token
    const token = crypto.randomBytes(32).toString("hex");
    const expires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    // Now safe to use identifier in upsert
    await prisma.passwordResetToken.deleteMany({
      where: { identifier: email },
       });
    await prisma.passwordResetToken.create({
      data: {
        identifier: email,
        token,
        expires,       
      },
    });

    const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/auth/reset-password?token=${token}`;

    await sendEmail({
      to: email,
      subject: "Reset Your Password",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px; text-align: center;">
          <h2>Password Reset Request</h2>
          <p>Hello <strong>${user.name || "User"}</strong>,</p>
          <p>You requested a password reset. Click the button below to set a new password:</p>
          <div style="margin: 30px 0;">
            <a href="${resetUrl}" style="background: #0070f3; color: white; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 16px;">
              Reset Password
            </a>
          </div>
          <p><small>This link will expire in 1 hour.</small></p>
          <p><small>If you didn't request this, please ignore this email.</small></p>
        </div>
      `,
    });

    return NextResponse.json(
      { success: true, message: "Password reset email sent" },
      { status: 200 },
    );
  } catch (error: any) {
    console.error("Forgot password error:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 },
    );
  }
}
```

## 📄 app\api\auth\register\route.ts
```typescript
// app/api/auth/register/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";
import crypto from "crypto";
import { sendEmail } from "@/lib/email"; // Assuming you have this utility

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(50),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["STUDENT", "INSTRUCTOR"]).default("STUDENT"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = registerSchema.parse(body);

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: validatedData.email.toLowerCase() },
    });

    if (existingUser) {
      return NextResponse.json({ error: "User with this email already exists" }, { status: 409 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(validatedData.password, 12);

    // Create user
    const user = await prisma.user.create({
      data: {
        name: validatedData.name,
        email: validatedData.email.toLowerCase(),
        password: hashedPassword,
        role: validatedData.role,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    // Email verification token
    const token = crypto.randomBytes(32).toString("hex");
    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    await prisma.verificationToken.create({
      data: {
        identifier: user.email,
        token,
        expires,        
      },
    });

    // Secure verification URL
    const verifyUrl = `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/api/auth/verify-email?token=${token}`;

    // Send verification email
    await sendEmail({
      to: user.email,
      subject: "Verify Your Email - LMS Platform",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
          <h2>Welcome to LMS Platform, ${user.name}!</h2>
          <p>Thank you for registering. Please verify your email to activate your account.</p>
          <p>
            <a href="${verifyUrl}" style="background-color: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
              Verify Email Address
            </a>
          </p>
          <p>Or copy and paste this link:</p>
          <p><a href="${verifyUrl}">${verifyUrl}</a></p>
          <p>This link expires in 24 hours.</p>
          <p>If you didn't register, ignore this email.</p>
          <hr>
          <small>LMS Platform Team</small>
        </div>
      `,
    });

    console.log(`New user registered: ${user.email} (${user.role}) - Verification email sent`);

    return NextResponse.json(
      {
        success: true,
        message: "User registered successfully. Please check your email to verify your account.",
        data: user,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: error.issues.map((e) => ({
            field: e.path[0],
            message: e.message,
          })),
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Failed to register user. Please try again later." },
      { status: 500 }
    );
  }
}
```

## 📄 app\api\auth\reset-password\route.ts
```typescript
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";

const schema = z.object({
  token: z.string().min(1, "Token is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { token, password } = schema.parse(body);

    // Find token by exact token match
    const resetToken = await prisma.passwordResetToken.findUnique({
      where: { token },
    });

    if (!resetToken) {
      return NextResponse.json({ error: "Invalid reset token" }, { status: 400 });
    }

    // Check expiration
    if (resetToken.expires < new Date()) {
      await prisma.passwordResetToken.delete({ where: { id: resetToken.id } }).catch(() => {});
      return NextResponse.json({ error: "Reset token has expired" }, { status: 400 });
    }

    // Find user by identifier (email stored in token)
    const user = await prisma.user.findUnique({
      where: { email: resetToken.identifier },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 400 });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Update user password
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword },
    });

    // Delete used token
    await prisma.passwordResetToken.delete({
      where: { id: resetToken.id },
    });

    return NextResponse.json(
      { success: true, message: "Password reset successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Reset password error:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid input", details: error.issues }, { status: 400 });
    }
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
```

## 📄 app\api\auth\verify-email\route.ts
```typescript
// app/api/auth/verify-email/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("token");

  if (!token) {
    return NextResponse.json({ error: "Missing token" }, { status: 400 });
  }

  try {
    // Find token (no include needed)
    const verificationToken = await prisma.verificationToken.findUnique({
      where: { token },
    });

    if (!verificationToken) {
      return NextResponse.json({ error: "Invalid or expired token" }, { status: 400 });
    }

    // Check expiration
    if (verificationToken.expires < new Date()) {
      await prisma.verificationToken.delete({
        where: { id: verificationToken.id },
      });
      return NextResponse.json({ error: "Token has expired" }, { status: 400 });
    }

    // Find user by identifier (email)
    const user = await prisma.user.findUnique({
      where: { email: verificationToken.identifier },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 400 });
    }

    // Mark user as verified
    await prisma.user.update({
      where: { id: user.id },
      data: { emailVerified: new Date() },
    });

    // Delete the token
    await prisma.verificationToken.delete({
      where: { id: verificationToken.id },
    });

    console.log(`Email verified for user: ${verificationToken.identifier}`);

    // Redirect to success page
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/login?verified=true`
    );
  } catch (error) {
    console.error("Verification error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
```

## 📄 app\api\auth\[...nextauth]\route.ts
```typescript
// app/api/auth/[...nextauth]/route.ts
import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
```

## 📄 app\api\certificate\generate\route.ts
```typescript
// app/api/certificate/generate/route.ts
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import path from "path";
import { writeFile, mkdir } from "fs/promises";
import { v4 as uuidv4 } from "uuid";

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { courseId } = await request.json();

  if (!courseId) {
    return NextResponse.json({ error: "courseId is required" }, { status: 400 });
  }

  const enrollment = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId: session.user.id, courseId } },
    include: { course: true },
  });

  if (!enrollment || enrollment.progress < 99.9) {
    return NextResponse.json({ error: "Course not completed" }, { status: 400 });
  }

  // Generate unique certificate ID
  const certificateId = uuidv4().slice(0, 8).toUpperCase();

  // Create PDF
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([842, 595]); // A4 landscape
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const { width, height } = page.getSize();

  page.drawText("Certificate of Completion", {
    x: width / 2 - 200,
    y: height - 120,
    size: 36,
    font: fontBold,
    color: rgb(0.1, 0.4, 0.8),
  });

  page.drawText(`This certifies that`, {
    x: width / 2 - 150,
    y: height - 180,
    size: 20,
    font,
  });

  page.drawText(session.user.name || "Student Name", {
    x: width / 2 - 150,
    y: height - 220,
    size: 28,
    font: fontBold,
    color: rgb(0.2, 0.6, 0.2),
  });

  page.drawText(`has successfully completed`, {
    x: width / 2 - 150,
    y: height - 260,
    size: 20,
    font,
  });

  page.drawText(enrollment.course.title, {
    x: width / 2 - 200,
    y: height - 300,
    size: 24,
    font: fontBold,
    color: rgb(0.1, 0.4, 0.8),
  });

  page.drawText(`Issued on ${new Date().toLocaleDateString()}`, {
    x: width / 2 - 150,
    y: height - 380,
    size: 16,
    font,
  });

  page.drawText(`Certificate ID: ${certificateId}`, {
    x: width / 2 - 100,
    y: height - 420,
    size: 14,
    font,
    color: rgb(0.5, 0.5, 0.5),
  });

  const pdfBytes = await pdfDoc.save();

  // Save to public/certificates
  const dir = path.join(process.cwd(), "public", "certificates");
  await mkdir(dir, { recursive: true });

  const fileName = `cert-${certificateId}-${session.user.id}-${courseId}.pdf`;
  const filePath = path.join(dir, fileName);
  await writeFile(filePath, pdfBytes);

  const url = `/certificates/${fileName}`;

  // Save/update in DB
  await prisma.certificate.upsert({
    where: { userId_courseId: { userId: session.user.id, courseId } },
    update: { downloadUrl: url, certificateId },
    create: {
      userId: session.user.id,
      courseId,
      certificateId,
      downloadUrl: url,
    },
  });

  return NextResponse.json({ url, certificateId });
}
```

## 📄 app\api\chat\route.ts
```typescript
// app/api/chat/route.ts
import { streamText } from "ai";
import { google } from "@ai-sdk/google";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    const result = await streamText({
      model: google("gemini-1.5-flash"),
      messages,
      temperature: 0.7,
      maxOutputTokens: 1024,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("AI Tutor error:", error);
    return new Response("AI service temporarily unavailable. Please try again.", { status: 500 });
  }
}
```

## 📄 app\api\courses\detail\[courseId]\route.ts
```typescript
// app/api/courses/detail/[courseId]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import logger from "@/lib/logger";

// GET: Public-facing course detail page (used on /courses/[slug] or similar)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }, // ← Correct type for Next.js 15+
) {
  try {
    const session = await getServerSession(authOptions);

    // Await the params safely
    const { courseId } = await params;

    if (!courseId) {
      return NextResponse.json({ error: "Course ID is required" }, { status: 400 });
    }

    // First: Check if course exists and get ownership info
    const courseCheck = await prisma.course.findUnique({
      where: { id: courseId },
      select: {
        id: true,
        published: true,
        instructorId: true,
        price: true,
        thumbnail: true,
        title: true,
      },
    });

    if (!courseCheck) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    // Determine access rights
    const userId = session?.user?.id;
    const userRole = session?.user?.role;

    const isAdmin = userRole === "ADMIN";
    const isInstructor = userRole === "INSTRUCTOR" && userId === courseCheck.instructorId;
    const canViewUnpublished = isAdmin || isInstructor;

    // If course is not published and user can't view unpublished → 404 (not leaked)
    if (!courseCheck.published && !canViewUnpublished) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    // Fetch full course details
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      include: {
        instructor: {
          select: {
            id: true,
            name: true,
            image: true,
            bio: true,
          },
        },
        lessons: {
          where: {
            published: canViewUnpublished ? undefined : true,
          },
          orderBy: { order: "asc" },
          select: {
            id: true,
            title: true,
            description: true,
            duration: true,
            order: true,
            published: true,
            videoUrl: true,
            content: true,
          },
        },
        _count: {
          select: {
            enrollments: true,
            reviews: true,
          },
        },
      },
    });

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    // Calculate lesson count manually
    const lessonCount = course.lessons.length;

    // Check if current user is enrolled (for "Continue Learning" button, etc.)
    let isEnrolled = false;
    let userProgress = null;

    if (userRole === "STUDENT" && userId) {
      const enrollment = await prisma.enrollment.findUnique({
        where: {
          userId_courseId: {
            userId,
            courseId,
          },
        },
        select: {
          progress: true,
          completedLessons: true,
          enrolledAt: true,
          lastAccessedAt: true,
        },
      });

      isEnrolled = !!enrollment;
      userProgress = enrollment;
    }

    // Determine if user can enroll (free course, published, not already enrolled)
    const canEnroll =
      userRole === "STUDENT" && courseCheck.published && courseCheck.price === 0 && !isEnrolled;

    return NextResponse.json({
      ...course,
      _count: {
        ...course._count,
        lessons: lessonCount,
      },
      isEnrolled,
      userProgress,
      canEnroll,
    });
  } catch (error: any) {
    logger.error("Error fetching course detail:", error);
    return NextResponse.json({ error: "Failed to load course details" }, { status: 500 });
  }
}
```

## 📄 app\api\courses\home\route.ts
```typescript
// app/api/courses/home/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import logger from "@/lib/logger";

export async function GET() {
  try {
    const [featuredCourses, popularFreeCourses, topCategories] = await Promise.all([
      // 1. Featured Courses (highlighted by admin/instructor)
      prisma.course.findMany({
        where: {
          published: true,
          featured: true,
        },
        include: {
          instructor: {
            select: {
              id: true,
              name: true,
              image: true,
            },
          },
          _count: {
            select: {
              enrollments: true,
              lessons: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
        take: 8, // Slightly more than needed for flexibility
      }),

      // 2. Most Popular Free Courses
      prisma.course.findMany({
        where: {
          published: true,
          price: 0,
        },
        include: {
          instructor: {
            select: {
              id: true,
              name: true,
              image: true,
            },
          },
          _count: {
            select: {
              enrollments: true,
              lessons: true,
            },
          },
        },
        orderBy: {
          enrollments: {
            _count: "desc",
          },
        },
        take: 8,
      }),

      // 3. Top Categories by enrollment (for category cards)
      prisma.course.groupBy({
        by: ["category"],
        where: {
          published: true,
        },
        _count: {
          _all: true,
        },
        _sum: {
          enrolledStudents: true,
        },
        orderBy: {
          _sum: {
            enrolledStudents: "desc",
          },
        },
        take: 6,
      }),
    ]);

    // Transform category data for frontend
    const categories = topCategories.map((cat) => ({
      name: cat.category,
      courseCount: cat._count._all,
      totalEnrollments: cat._sum.enrolledStudents || 0,
    }));

    return NextResponse.json(
      {
        success: true,
        data: {
          featured: featuredCourses,
          free: popularFreeCourses,
          categories,
        },
      },
      { status: 200 },
    );
  } catch (error: any) {
    logger.error("Failed to load home page courses:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to load courses. Please try again later.",
      },
      { status: 500 },
    );
  }
}

// Optional: Add caching headers for better performance
export const dynamic = "force-dynamic"; // Remove if you want static generation
export const revalidate = 60; // Revalidate every 60 seconds (good for ISR)
```

## 📄 app\api\courses\route.ts
```typescript
// app/api/courses/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { courseSchema, validateRequest, CourseInput } from "@/lib/validation";
import logger, { auditLog } from "@/lib/logger";

// GET /api/courses - List and search published courses (public endpoint)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const level = searchParams.get("level");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const sort = searchParams.get("sort") || "newest";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get("limit") || "12")));
    const skip = (page - 1) * limit;

    // Build dynamic where clause
    const whereClause: any = {
      published: true,
    };

    if (category) whereClause.category = category;
    if (level) whereClause.level = level;
    if (minPrice || maxPrice) {
      whereClause.price = {};
      if (minPrice) whereClause.price.gte = parseFloat(minPrice);
      if (maxPrice) whereClause.price.lte = parseFloat(maxPrice);
    }
    if (search) {
      whereClause.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
        { instructor: { name: { contains: search, mode: "insensitive" } } },
      ];
    }

    // Dynamic sorting
    let orderBy: any = { createdAt: "desc" };

    switch (sort) {
      case "popular":
        orderBy = { enrolledStudents: "desc" };
        break;
      case "price-low":
        orderBy = { price: "asc" };
        break;
      case "price-high":
        orderBy = { price: "desc" };
        break;
      case "rating":
        orderBy = { averageRating: "desc" };
        break;
      case "newest":
      default:
        orderBy = { createdAt: "desc" };
        break;
    }

    const [courses, total] = await Promise.all([
      prisma.course.findMany({
        where: whereClause,
        include: {
          instructor: {
            select: { id: true, name: true, image: true },
          },
          _count: {
            select: {
              enrollments: true,
              lessons: true,
              reviews: true,
            },
          },
          lessons: {
            select: { duration: true },
          },
        },
        orderBy,
        skip,
        take: limit,
      }),
      prisma.course.count({ where: whereClause }),
    ]);

    // Safely calculate total duration (handle null duration)
    const coursesWithDuration = courses.map((course) => ({
      ...course,
      totalDuration: course.lessons.reduce(
        (sum, lesson) => sum + (lesson.duration ?? 0), // ← Fixed: null-safe
        0
      ),
    }));

    return NextResponse.json({
      courses: coursesWithDuration,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1,
      },
    });
  } catch (error: any) {
    logger.error("Failed to fetch courses:", error);
    return NextResponse.json({ error: "Failed to load courses" }, { status: 500 });
  }
}

// POST /api/courses - Create new course (Instructor or Admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    if (session.user.role !== "INSTRUCTOR" && session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Only instructors and admins can create courses" },
        { status: 403 },
      );
    }

    // Parse and validate body
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const validatedData = await validateRequest<CourseInput>(courseSchema, body);

    // Optional: Limit free instructors to 3 courses
    if (session.user.role === "INSTRUCTOR") {
      const courseCount = await prisma.course.count({
        where: { instructorId: session.user.id },
      });

      if (courseCount >= 3) {
        return NextResponse.json(
          {
            error:
              "Free instructors are limited to 3 courses. Upgrade to premium for unlimited courses.",
          },
          { status: 403 },
        );
      }
    }

    // Create course
    const course = await prisma.course.create({
      data: {
        title: validatedData.title,
        description: validatedData.description,
        price: validatedData.price ?? 0,
        category: validatedData.category,
        thumbnail: validatedData.thumbnail,
        level: validatedData.level ?? "beginner",
        language: validatedData.language ?? "English",
        prerequisites: validatedData.prerequisites ?? [],
        objectives: validatedData.objectives ?? [],
        published: validatedData.published ?? false,
        featured: validatedData.featured ?? false,
        instructorId: session.user.id,
      },
      include: {
        instructor: {
          select: { id: true, name: true, image: true },
        },
      },
    });

    // Audit logging
    auditLog("COURSE_CREATED", session.user.id, {
      courseId: course.id,
      title: course.title,
      instructorId: session.user.id,
    });

    logger.info(`Course created: ${course.id} by user ${session.user.id}`);

    return NextResponse.json(
      {
        success: true,
        data: course,
        message: "Course created successfully",
      },
      { status: 201 },
    );
  } catch (error: any) {
    logger.error("Course creation error:", error);

    if (error.message?.startsWith("Validation failed:")) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ error: "Failed to create course" }, { status: 500 });
  }
}

// Optional: Add caching for public GET
export const revalidate = 60; // Revalidate every 60 seconds (ISR)
```

## 📄 app\api\courses\[courseId]\enroll\route.ts
```typescript
// app/api/courses/[courseId]/enroll/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import logger from "@/lib/logger";

// POST /api/courses/[courseId]/enroll - Enroll student in a course
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> },
) {
  try {
    const session = await getServerSession(authOptions);

    // Must be logged in
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    // Only students can enroll
    if (session.user.role !== "STUDENT") {
      return NextResponse.json({ error: "Only students can enroll in courses" }, { status: 403 });
    }

    // Await dynamic param (Next.js 15+)
    const { courseId } = await params;

    if (!courseId) {
      return NextResponse.json({ error: "Course ID is required" }, { status: 400 });
    }

    // Fetch course - must be published and not archived
    const course = await prisma.course.findUnique({
      where: {
        id: courseId,
        published: true,
        archived: false,
      },
      select: {
        id: true,
        title: true,
        price: true,
        thumbnail: true,
        enrolledStudents: true,
        instructor: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
      },
    });

    if (!course) {
      return NextResponse.json(
        { error: "Course not found or not available for enrollment" },
        { status: 404 },
      );
    }

    // Prevent double enrollment
    const existingEnrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId: session.user.id,
          courseId,
        },
      },
    });

    if (existingEnrollment) {
      return NextResponse.json(
        { error: "You are already enrolled in this course" },
        { status: 409 },
      );
    }

    // Handle paid courses (future-proof)
    if (course.price > 0) {
      return NextResponse.json(
        {
          error: "This is a paid course. Payment integration coming soon.",
          requiresPayment: true,
          price: course.price,
        },
        { status: 402 }, // Payment Required
      );
    }

    // Create enrollment
    const enrollment = await prisma.enrollment.create({
      data: {
        userId: session.user.id,
        courseId,
        pricePaid: course.price, // 0 for free courses
        progress: 0,
        completedLessons: [],
      },
      include: {
        course: {
          select: {
            id: true,
            title: true,
            thumbnail: true,
            price: true,
            instructor: {
              select: {
                id: true,
                name: true,
                image: true,
              },
            },
          },
        },
      },
    });

    // Increment enrollment count on course
    await prisma.course.update({
      where: { id: courseId },
      data: {
        enrolledStudents: { increment: 1 },
      },
    });

    logger.info(`Student ${session.user.id} successfully enrolled in course ${courseId}`);

    return NextResponse.json(
      {
        success: true,
        message: "Successfully enrolled in the course!",
        data: enrollment,
      },
      { status: 201 },
    );
  } catch (error: any) {
    logger.error("Enrollment error:", error);

    return NextResponse.json(
      { error: "Failed to enroll in course. Please try again." },
      { status: 500 },
    );
  }
}
```

## 📄 app\api\courses\[courseId]\lessons\reorder\route.ts
```typescript
// app/api/courses/[courseId]/lessons/reorder/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import logger from "@/lib/logger";

// Accept full ordered list of lesson IDs (best for drag-and-drop)
const reorderSchema = z.object({
  lessonIds: z.array(z.string()).min(1, "At least one lesson ID is required"),
});

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    if (session.user.role !== "INSTRUCTOR" && session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Instructor or Admin role required" }, { status: 403 });
    }

    const { courseId } = await params;

    if (!courseId) {
      return NextResponse.json({ error: "Course ID is required" }, { status: 400 });
    }

    // Verify course ownership
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true, instructorId: true },
    });

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    if (course.instructorId !== session.user.id && session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized to reorder lessons in this course" },
        { status: 403 }
      );
    }

    // Parse and validate body
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const { lessonIds } = reorderSchema.parse(body);

    // Fetch all lessons in the course to validate
    const existingLessons = await prisma.lesson.findMany({
      where: { courseId },
      select: { id: true },
    });

    const existingIds = new Set(existingLessons.map((l) => l.id));

    // Ensure all provided lesson IDs belong to this course
    for (const id of lessonIds) {
      if (!existingIds.has(id)) {
        return NextResponse.json(
          { error: `Lesson ID ${id} does not belong to this course` },
          { status: 400 }
        );
      }
    }

    // Ensure no duplicates and correct count
    const uniqueIds = new Set(lessonIds);
    if (uniqueIds.size !== lessonIds.length) {
      return NextResponse.json({ error: "Duplicate lesson IDs provided" }, { status: 400 });
    }

    if (uniqueIds.size !== existingLessons.length) {
      return NextResponse.json(
        { error: "Number of lessons does not match course lessons" },
        { status: 400 }
      );
    }

    // Update orders in a transaction
    await prisma.$transaction(
      lessonIds.map((id, index) =>
        prisma.lesson.update({
          where: { id },
          data: { order: index + 1 },
        })
      )
    );

    logger.info(
      `Lessons reordered in course ${courseId} by user ${session.user.id}. New order: ${lessonIds.join(", ")}`
    );

    return NextResponse.json({
      success: true,
      message: "Lessons reordered successfully",
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: error.issues },
        { status: 400 }
      );
    }

    logger.error("Lesson reorder error:", error);
    return NextResponse.json({ error: "Failed to reorder lessons" }, { status: 500 });
  }
}
```

## 📄 app\api\courses\[courseId]\lessons\route.ts
```typescript
// app/api/courses/[courseId]/lessons/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { lessonSchema, validateRequest, LessonInput } from "@/lib/validation";
import logger from "@/lib/logger";
import { z } from "zod";

// ── GET: Fetch all lessons for a course ──────────────────────────────────────
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    // Await params (required in Next.js 15+ / 16)
    const { courseId } = await params;

    if (!courseId) {
      return NextResponse.json({ error: "Course ID is required" }, { status: 400 });
    }

    const course = await prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true, published: true, instructorId: true },
    });

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    // Only show unpublished lessons to owner or admin
    const canViewUnpublished =
      session?.user?.id &&
      (session.user.role === "ADMIN" || session.user.id === course.instructorId);

    const whereClause: any = { courseId };
    if (!canViewUnpublished) {
      whereClause.published = true;
    }

    const lessons = await prisma.lesson.findMany({
      where: whereClause,
      orderBy: { order: "asc" },
      select: {
        id: true,
        title: true,
        description: true,
        duration: true,
        order: true,
        published: true,
        videoUrl: true,
        content: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return NextResponse.json(lessons);
  } catch (error: any) {
    logger.error("Failed to fetch lessons:", error);
    return NextResponse.json({ error: "Failed to fetch lessons" }, { status: 500 });
  }
}

// ── POST: Create a new lesson (Instructor only) ──────────────────────────────
const createLessonSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().optional(),
  order: z.number().int().min(1).optional(),
  // Add more fields if needed (videoUrl, duration, etc.)
});

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id || session.user.role !== "INSTRUCTOR") {
      return NextResponse.json({ error: "Instructor role required" }, { status: 403 });
    }

    const { courseId } = await params;

    if (!courseId) {
      return NextResponse.json({ error: "Course ID is required" }, { status: 400 });
    }

    // Verify ownership
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      select: { instructorId: true },
    });

    if (!course || course.instructorId !== session.user.id) {
      return NextResponse.json(
        { error: "Course not found or not owned by you" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const validated = createLessonSchema.parse(body);

    // Get next order if not provided
    const lastLesson = await prisma.lesson.findFirst({
      where: { courseId },
      orderBy: { order: "desc" },
      select: { order: true },
    });

    const nextOrder = validated.order ?? (lastLesson?.order || 0) + 1;

    const lesson = await prisma.lesson.create({
      data: {
        title: validated.title,
        description: validated.description ?? null,
        order: nextOrder,
        courseId,
        published: false, // start as draft
        // Add other optional fields if you expand the schema later
      },
      select: {
        id: true,
        title: true,
        description: true,
        order: true,
        published: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    logger.info(`Lesson created: ${lesson.id} in course ${courseId} by user ${session.user.id}`);

    return NextResponse.json(
      {
        success: true,
        data: lesson,
        message: "Lesson created successfully",
      },
      { status: 201 }
    );
  } catch (error: any) {
    logger.error("Lesson creation error:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json({ error: "Failed to create lesson" }, { status: 500 });
  }
}
```

## 📄 app\api\courses\[courseId]\lessons\[lessonId]\route.ts
```typescript
// app/api/courses/[courseId]/lessons/[lessonId]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { lessonSchema, validateRequest, LessonInput } from "@/lib/validation";
import logger from "@/lib/logger";
import { z } from "zod";

// ── GET: Fetch single lesson with navigation & progress ───────────────────────
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string; lessonId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    const { courseId, lessonId } = await params;

    if (!courseId || !lessonId) {
      return NextResponse.json({ error: "Course ID and Lesson ID are required" }, { status: 400 });
    }

    const course = await prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true, published: true, instructorId: true },
    });

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    // Authorization: Admin, Instructor (owner), or Enrolled Student
    let canAccess = false;

    if (session?.user?.id) {
      if (session.user.role === "ADMIN" || session.user.id === course.instructorId) {
        canAccess = true;
      } else if (session.user.role === "STUDENT") {
        const enrollment = await prisma.enrollment.findUnique({
          where: {
            userId_courseId: {
              userId: session.user.id,
              courseId,
            },
          },
        });
        canAccess = !!enrollment;
      }
    }

    if (!canAccess) {
      return NextResponse.json({ error: "Unauthorized to access this lesson" }, { status: 403 });
    }

    // Unpublished lessons visible only to owner/admin
    const whereClause: any = { id: lessonId, courseId };
    if (session?.user?.role !== "ADMIN" && session?.user?.id !== course.instructorId) {
      whereClause.published = true;
    }

    const lesson = await prisma.lesson.findUnique({
      where: whereClause,
      select: {
        id: true,
        title: true,
        description: true,
        content: true,
        videoUrl: true,
        duration: true,
        order: true,
        published: true,
        createdAt: true,
        updatedAt: true,
        course: {
          select: {
            id: true,
            title: true,
            instructor: {
              select: { id: true, name: true, image: true },
            },
          },
        },
      },
    });

    if (!lesson) {
      return NextResponse.json({ error: "Lesson not found" }, { status: 404 });
    }

    // Navigation: previous/next lessons
    const [previousLesson, nextLesson] = await Promise.all([
      prisma.lesson.findFirst({
        where: {
          courseId,
          order: { lt: lesson.order },
          published:
            session?.user?.role !== "ADMIN" && session?.user?.id !== course.instructorId
              ? true
              : undefined,
        },
        orderBy: { order: "desc" },
        select: { id: true, title: true, order: true },
      }),
      prisma.lesson.findFirst({
        where: {
          courseId,
          order: { gt: lesson.order },
          published:
            session?.user?.role !== "ADMIN" && session?.user?.id !== course.instructorId
              ? true
              : undefined,
        },
        orderBy: { order: "asc" },
        select: { id: true, title: true, order: true },
      }),
    ]);

    // Student progress
    let userProgress = null;
    if (session?.user?.role === "STUDENT") {
      userProgress = await prisma.progress.findUnique({
        where: {
          userId_lessonId: {
            userId: session.user.id,
            lessonId,
          },
        },
        select: {
          completed: true,
          watchedTime: true,
          lastWatched: true,
          notes: true,
        },
      });
    }

    return NextResponse.json({
      ...lesson,
      navigation: { previous: previousLesson, next: nextLesson },
      userProgress,
    });
  } catch (error: any) {
    logger.error("Failed to fetch lesson:", error);
    return NextResponse.json({ error: "Failed to fetch lesson" }, { status: 500 });
  }
}

// ── PUT: Update lesson (Instructor/Admin only) ───────────────────────────────
const updateLessonSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").optional(),
  description: z.string().optional().nullable(),
  videoUrl: z.string().url("Invalid video URL").optional().nullable(),
  duration: z.number().int().min(0).optional(),
  published: z.boolean().optional(),
  // Add more fields if needed
});

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string; lessonId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id || (session.user.role !== "INSTRUCTOR" && session.user.role !== "ADMIN")) {
      return NextResponse.json({ error: "Instructor or Admin role required" }, { status: 403 });
    }

    const { courseId, lessonId } = await params;

    if (!courseId || !lessonId) {
      return NextResponse.json({ error: "Invalid IDs" }, { status: 400 });
    }

    // Verify course ownership
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true, instructorId: true },
    });

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    if (course.instructorId !== session.user.id && session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized to update lessons in this course" },
        { status: 403 }
      );
    }

    // Verify lesson exists in course
    const existingLesson = await prisma.lesson.findUnique({
      where: { id: lessonId },
      select: { courseId: true, duration: true },
    });

    if (!existingLesson || existingLesson.courseId !== courseId) {
      return NextResponse.json({ error: "Lesson not found in this course" }, { status: 404 });
    }

    const body = await request.json();
    const validatedData = updateLessonSchema.parse(body);

    const updatedLesson = await prisma.lesson.update({
      where: { id: lessonId },
      data: validatedData,
      select: {
        id: true,
        title: true,
        description: true,
        duration: true,
        order: true,
        published: true,
        videoUrl: true,
        content: true,
        updatedAt: true,
      },
    });

    // Update course total duration if duration changed
    if (validatedData.duration !== undefined && validatedData.duration !== existingLesson.duration) {
      const totalDuration = await prisma.lesson.aggregate({
        where: { courseId },
        _sum: { duration: true },
      });

      await prisma.course.update({
        where: { id: courseId },
        data: { totalDuration: totalDuration._sum.duration || 0 },
      });
    }

    logger.info(`Lesson updated: ${lessonId} by ${session.user.id}`);

    return NextResponse.json({
      success: true,
      data: updatedLesson,
      message: "Lesson updated successfully",
    });
  } catch (error: any) {
    logger.error("Lesson update error:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json({ error: "Failed to update lesson" }, { status: 500 });
  }
}

// ── DELETE: Remove lesson & reorder ────────────────────────────────────────
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string; lessonId: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id || (session.user.role !== "INSTRUCTOR" && session.user.role !== "ADMIN")) {
      return NextResponse.json({ error: "Instructor or Admin role required" }, { status: 403 });
    }

    const { courseId, lessonId } = await params;

    if (!courseId || !lessonId) {
      return NextResponse.json({ error: "Invalid IDs" }, { status: 400 });
    }

    // Verify ownership
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true, instructorId: true },
    });

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    if (course.instructorId !== session.user.id && session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized to delete lessons from this course" },
        { status: 403 }
      );
    }

    // Verify lesson exists
    const existingLesson = await prisma.lesson.findUnique({
      where: { id: lessonId, courseId },
    });

    if (!existingLesson) {
      return NextResponse.json({ error: "Lesson not found" }, { status: 404 });
    }

    // Delete lesson
    await prisma.lesson.delete({ where: { id: lessonId } });

    // Reorder remaining lessons
    const remainingLessons = await prisma.lesson.findMany({
      where: { courseId },
      orderBy: { order: "asc" },
      select: { id: true },
    });

    for (let i = 0; i < remainingLessons.length; i++) {
      await prisma.lesson.update({
        where: { id: remainingLessons[i].id },
        data: { order: i + 1 },
      });
    }

    // Update course total duration
    const totalDuration = await prisma.lesson.aggregate({
      where: { courseId },
      _sum: { duration: true },
    });

    await prisma.course.update({
      where: { id: courseId },
      data: { totalDuration: totalDuration._sum.duration || 0 },
    });

    logger.info(`Lesson deleted: ${lessonId} by ${session.user.id}`);

    return NextResponse.json({
      success: true,
      message: "Lesson deleted and remaining lessons reordered",
    });
  } catch (error: any) {
    logger.error("Lesson deletion error:", error);
    return NextResponse.json({ error: "Failed to delete lesson" }, { status: 500 });
  }
}
```

## 📄 app\api\courses\[courseId]\route.ts
```typescript
// app/api/courses/[courseId]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import logger from "@/lib/logger";

// GET: Fetch detailed course information by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> },
) {
  try {
    const session = await getServerSession(authOptions);

    const userId = session?.user?.id;
    const userRole = session?.user?.role;

    // Await dynamic params (Next.js 15+ requirement)
    const { courseId } = await params;

    if (!courseId) {
      return NextResponse.json({ error: "Course ID is required" }, { status: 400 });
    }

    // Determine if user can view unpublished content
    const isAdmin = userRole === "ADMIN";
    const isInstructor = userRole === "INSTRUCTOR";

    let instructorId: string | null = null;
    if (isInstructor || isAdmin) {
      const courseCheck = await prisma.course.findUnique({
        where: { id: courseId },
        select: { instructorId: true, published: true },
      });

      if (!courseCheck) {
        return NextResponse.json({ error: "Course not found" }, { status: 404 });
      }

      instructorId = courseCheck.instructorId;
    }

    const canViewUnpublished = isAdmin || (isInstructor && instructorId === userId);

    // Fetch course with relations
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      include: {
        instructor: {
          select: {
            id: true,
            name: true,
            image: true,
            bio: true,
          },
        },
        lessons: {
          where: {
            published: canViewUnpublished ? undefined : true,
          },
          orderBy: { order: "asc" },
          select: {
            id: true,
            title: true,
            description: true,
            duration: true,
            order: true,
            published: true,
            videoUrl: true,
          },
        },
        _count: {
          select: {
            enrollments: true,
            reviews: true,
          },
        },
      },
    });

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    // Access control for students: must be published OR enrolled
    if (userRole === "STUDENT" && !course.published) {
      if (!userId) {
        return NextResponse.json({ error: "Authentication required" }, { status: 401 });
      }

      const enrollment = await prisma.enrollment.findUnique({
        where: {
          userId_courseId: {
            userId,
            courseId,
          },
        },
      });

      if (!enrollment) {
        return NextResponse.json(
          { error: "You are not enrolled in this course" },
          { status: 403 },
        );
      }
    }

    // Calculate lesson count manually (Prisma doesn't support _count.lessons directly)
    const lessonCount = course.lessons.length;

    // Get student progress if enrolled
    let userProgress = null;
    if (userRole === "STUDENT" && userId) {
      userProgress = await prisma.enrollment.findUnique({
        where: {
          userId_courseId: {
            userId,
            courseId,
          },
        },
        select: {
          progress: true,
          completedLessons: true,
          enrolledAt: true,
          lastAccessedAt: true,
        },
      });
    }

    // Determine if student can enroll (free + published + not already enrolled)
    const canEnroll =
      userRole === "STUDENT" &&
      course.published &&
      course.price === 0 &&
      !userProgress;

    return NextResponse.json({
      ...course,
      _count: {
        ...course._count,
        lessons: lessonCount,
      },
      userProgress,
      canEnroll,
    });
  } catch (error: any) {
    logger.error("Failed to fetch course details:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// PUT: Update course (Instructor or Admin only)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> },
) {
  try {
    const session = await getServerSession(authOptions);
    if (
      !session?.user?.id ||
      (session.user.role !== "INSTRUCTOR" && session.user.role !== "ADMIN")
    ) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { courseId } = await params;
    if (!courseId) {
      return NextResponse.json({ error: "Course ID required" }, { status: 400 });
    }

    const existingCourse = await prisma.course.findUnique({
      where: { id: courseId },
      select: { instructorId: true },
    });

    if (!existingCourse) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    if (existingCourse.instructorId !== session.user.id && session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Not authorized to edit this course" }, { status: 403 });
    }

    const body = await request.json();
    const {
      title,
      description,
      price,
      category,
      thumbnail,
      level,
      language,
      published,
      featured,
      prerequisites,
      objectives,
    } = body;

    const updatedCourse = await prisma.course.update({
      where: { id: courseId },
      data: {
        title,
        description,
        price,
        category,
        thumbnail,
        level,
        language,
        published,
        featured,
        prerequisites,
        objectives,
      },
      include: {
        instructor: {
          select: { id: true, name: true, image: true },
        },
      },
    });

    logger.info(`Course ${courseId} updated by user ${session.user.id}`);

    return NextResponse.json({
      success: true,
      data: updatedCourse,
      message: "Course updated successfully",
    });
  } catch (error: any) {
    logger.error("Course update error:", error);
    return NextResponse.json({ error: "Failed to update course" }, { status: 500 });
  }
}

// DELETE: Delete course (Instructor owner or Admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ courseId: string }> },
) {
  try {
    const session = await getServerSession(authOptions);
    if (
      !session?.user?.id ||
      (session.user.role !== "INSTRUCTOR" && session.user.role !== "ADMIN")
    ) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { courseId } = await params;
    if (!courseId) {
      return NextResponse.json({ error: "Course ID required" }, { status: 400 });
    }

    const course = await prisma.course.findUnique({
      where: { id: courseId },
      select: { instructorId: true },
    });

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    if (course.instructorId !== session.user.id && session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Not authorized to delete this course" }, { status: 403 });
    }

    await prisma.course.delete({
      where: { id: courseId },
    });

    logger.info(`Course ${courseId} deleted by user ${session.user.id}`);

    return NextResponse.json({
      success: true,
      message: "Course deleted successfully",
    });
  } catch (error: any) {
    logger.error("Course deletion error:", error);
    return NextResponse.json({ error: "Failed to delete course" }, { status: 500 });
  }
}
```

## 📄 app\api\enrollments\progress\route.ts
```typescript
// app/api/enrollments/progress/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import logger from "@/lib/logger";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { courseId, lessonId, watchedTime, completed } = body;

    if (!courseId || !lessonId) {
      return NextResponse.json({ error: "courseId and lessonId are required" }, { status: 400 });
    }

    // 1. Verify enrollment exists
    const enrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId: session.user.id,
          courseId,
        },
      },
      include: {
        course: {
          include: {
            lessons: {
              select: { id: true },
            },
          },
        },
      },
    });

    if (!enrollment) {
      return NextResponse.json({ error: "Not enrolled in this course" }, { status: 404 });
    }

    // 2. Update watched time (incremental)
    if (typeof watchedTime === "number" && watchedTime > 0) {
      await prisma.progress.upsert({
        where: {
          userId_lessonId: {
            userId: session.user.id,
            lessonId,
          },
        },
        update: {
          watchedTime: { increment: watchedTime },
          lastWatched: new Date(),
        },
        create: {
          userId: session.user.id,
          lessonId,
          courseId,
          watchedTime,
          lastWatched: new Date(),
        },
      });
    }

    // 3. Update completion status (if provided)
    let updatedEnrollment = enrollment;

    if (typeof completed === "boolean") {
      let completedLessons = [...enrollment.completedLessons];

      if (completed) {
        if (!completedLessons.includes(lessonId)) {
          completedLessons.push(lessonId);
        }
      } else {
        completedLessons = completedLessons.filter((id) => id !== lessonId);
      }

      const totalLessons = enrollment.course.lessons.length;
      const progress = totalLessons > 0 ? (completedLessons.length / totalLessons) * 100 : 0;

      updatedEnrollment = await prisma.enrollment.update({
        where: {
          userId_courseId: {
            userId: session.user.id,
            courseId,
          },
        },
        data: {
          progress,
          completedLessons,
          lastAccessedAt: new Date(),
        },
        include: {
          course: {
            include: {
              lessons: {
                select: { id: true }, // only need IDs for count
              },
            },
          },
        },
      });

      logger.info(
        `Progress updated for user ${session.user.id} in course ${courseId}: ${
          completedLessons.length
        }/${totalLessons} completed (${progress.toFixed(1)}%)`,
      );
    }

    return NextResponse.json({
      success: true,
      enrollment: updatedEnrollment,
      message: completed !== undefined ? "Lesson completion updated" : "Progress tracked",
    });
  } catch (error: any) {
    logger.error("Progress update failed:", error);
    return NextResponse.json({ error: "Failed to update progress" }, { status: 500 });
  }
}
```

## 📄 app\api\enrollments\progress\stats\route.ts
```typescript
// app/api/enrollments/progress/stats/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const [totalEnrollments, completedCourses, recentActivity, dailyProgress] = await Promise.all([
      // Total enrollments
      prisma.enrollment.count({
        where: { userId: session.user.id },
      }),

      // Completed courses (progress = 100%)
      prisma.enrollment.count({
        where: {
          userId: session.user.id,
          progress: 100,
        },
      }),

      // Recent activity (last 30 days)
      prisma.enrollment.findMany({
        where: {
          userId: session.user.id,
          updatedAt: {
            gte: thirtyDaysAgo,
          },
        },
        include: {
          course: {
            select: {
              title: true,
              instructor: {
                select: { name: true },
              },
            },
          },
        },
        orderBy: {
          updatedAt: "desc",
        },
        take: 10,
      }),

      // Daily progress for streak calculation
      prisma.enrollment.groupBy({
        by: ["updatedAt"],
        where: {
          userId: session.user.id,
          updatedAt: {
            gte: thirtyDaysAgo,
          },
          progress: {
            gt: 0,
          },
        },
        _count: true,
      }),
    ]);

    // Calculate current streak
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 30; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(checkDate.getDate() - i);

      const hadActivity = dailyProgress.some((progress) => {
        const progressDate = new Date(progress.updatedAt);
        progressDate.setHours(0, 0, 0, 0);
        return progressDate.getTime() === checkDate.getTime();
      });

      if (hadActivity) {
        streak++;
      } else {
        break;
      }
    }

    return NextResponse.json({
      totalEnrollments,
      completedCourses,
      recentActivity,
      streak,
      dailyProgress,
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch progress stats" }, { status: 500 });
  }
}
```

## 📄 app\api\enrollments\route.ts
```typescript
// app/api/enrollments/route.ts - For Test enrollment handling
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);

  // Must be logged in
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { courseId } = await req.json();

  if (!courseId) {
    return NextResponse.json({ error: "courseId is required" }, { status: 400 });
  }

  try {
    // Check if course exists and is published
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true, published: true, price: true },
    });

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    if (!course.published) {
      return NextResponse.json({ error: "Course not available" }, { status: 403 });
    }

    // Create or update enrollment (upsert prevents duplicates)
    const enrollment = await prisma.enrollment.upsert({
      where: {
        userId_courseId: {
          userId: session.user.id,
          courseId,
        },
      },
      update: {
        progress: 0,
        completedLessons: [],
        lastAccessedAt: new Date(),
      },
      create: {
        userId: session.user.id,
        courseId,
        progress: 0,
        completedLessons: [],
        enrolledAt: new Date(),
        lastAccessedAt: new Date(),
      },
    });

    return NextResponse.json({ success: true, enrollment });
  } catch (error) {
    console.error("Enrollment creation error:", error);
    return NextResponse.json({ error: "Failed to enroll" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const courseId = searchParams.get("courseId");

  if (!courseId) {
    return NextResponse.json({ error: "courseId required" }, { status: 400 });
  }

  const enrollment = await prisma.enrollment.findUnique({
    where: {
      userId_courseId: {
        userId: session.user.id,
        courseId,
      },
    },
    select: {
      id: true,
      progress: true,
      completedLessons: true,
    },
  });

  if (!enrollment) {
    return NextResponse.json({ error: "Not enrolled" }, { status: 404 });
  }

  return NextResponse.json(enrollment);
}
```

## 📄 app\api\health\route.ts
```typescript
// app/api/health/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Optional: Add a quick DB check if needed
    // await prisma.$queryRaw`SELECT 1`;

    return NextResponse.json(
      {
        status: "healthy",
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: process.env.NODE_ENV,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Health check failed:", error);
    return NextResponse.json(
      {
        status: "unhealthy",
        error: "Internal server error",
      },
      { status: 500 }
    );
  }
}
```

## 📄 app\api\instructor\analytics\route.ts
```typescript
// app/api/instructor/analytics/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

// GET /api/instructor/analytics - Get instructor analytics
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "INSTRUCTOR") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const timeframe = searchParams.get("timeframe") || "month"; // day, week, month, year

    const now = new Date();
    let startDate = new Date();

    switch (timeframe) {
      case "day":
        startDate.setDate(now.getDate() - 1);
        break;
      case "week":
        startDate.setDate(now.getDate() - 7);
        break;
      case "month":
        startDate.setMonth(now.getMonth() - 1);
        break;
      case "year":
        startDate.setFullYear(now.getFullYear() - 1);
        break;
    }

    // Get overall stats
    const [totalStats, enrollmentTrends, topCourses, recentEnrollments] = await Promise.all([
      // Total stats
      prisma.course.aggregate({
        where: {
          instructorId: session.user.id,
        },
        _count: { id: true },
        _sum: { price: true },
      }),

      // Enrollment trends
      prisma.enrollment.groupBy({
        by: ["enrolledAt"],
        where: {
          course: {
            instructorId: session.user.id,
          },
          enrolledAt: {
            gte: startDate,
          },
        },
        _count: true,
        orderBy: {
          enrolledAt: "asc",
        },
      }),

      // Top courses
      prisma.course.findMany({
        where: {
          instructorId: session.user.id,
        },
        include: {
          _count: {
            select: { enrollments: true },
          },
        },
        orderBy: {
          enrollments: {
            _count: "desc",
          },
        },
        take: 5,
      }),

      // Recent enrollments
      prisma.enrollment.findMany({
        where: {
          course: {
            instructorId: session.user.id,
          },
        },
        include: {
          course: {
            select: {
              title: true,
            },
          },
          user: {
            select: {
              name: true,
              email: true,
            },
          },
        },
        orderBy: {
          enrolledAt: "desc",
        },
        take: 10,
      }),
    ]);

    // Calculate revenue from enrollments (this should use actual payment data)
    const totalEnrollments = await prisma.enrollment.count({
      where: {
        course: {
          instructorId: session.user.id,
        },
      },
    });

    const totalRevenue = totalStats._sum.price || 0;

    return NextResponse.json({
      overview: {
        totalCourses: totalStats._count.id,
        totalEnrollments,
        totalRevenue,
        avgCourseRating: 0, // Add when reviews are implemented
      },
      trends: {
        enrollments: enrollmentTrends.map((trend) => ({
          date: trend.enrolledAt,
          count: trend._count,
        })),
      },
      topCourses: topCourses.map((course) => ({
        id: course.id,
        title: course.title,
        enrollments: course._count.enrollments,
        revenue: course.price * course._count.enrollments,
      })),
      recentEnrollments,
    });
  } catch (error) {
    console.error("Analytics error:", error);
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 });
  }
}
```

## 📄 app\api\instructor\courses\route.ts
```typescript
// app/api/instructor/courses/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

// ── Schema for creating a course ──────────────────────────────────────
const createCourseSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(50, "Description must be at least 50 characters"),
  category: z.string().min(1, "Category is required"),
  level: z.enum(["beginner", "intermediate", "advanced"]),
  price: z.number().min(0, "Price cannot be negative"),
  thumbnail: z.string().url("Invalid thumbnail URL").optional(),
});

// ── GET: List instructor's courses ───────────────────────────────────
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || (session.user.role !== "INSTRUCTOR" && session.user.role !== "ADMIN")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const courses = await prisma.course.findMany({
      where: { instructorId: session.user.id },
      include: {
        _count: {
          select: {
            enrollments: true,
            lessons: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(courses);
  } catch (error) {
    console.error("GET /instructor/courses error:", error);
    return NextResponse.json({ error: "Failed to fetch courses" }, { status: 500 });
  }
}

// ── POST: Create new course ──────────────────────────────────────────
export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user || session.user.role !== "INSTRUCTOR") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const validated = createCourseSchema.parse(body);

    const course = await prisma.course.create({
      data: {
        ...validated,
        instructorId: session.user.id,
        published: false, // always start as draft
      },
    });

    return NextResponse.json(course, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: error.issues },
        { status: 400 }
      );
    }

    console.error("POST /instructor/courses error:", error);
    return NextResponse.json({ error: "Failed to create course" }, { status: 500 });
  }
}
```

## 📄 app\api\instructor\courses\[id]\route.ts
```typescript
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const updateCourseSchema = z.object({
  title: z.string().min(5).optional(),
  description: z.string().min(50).optional(),
  category: z.string().min(1).optional(),
  level: z.enum(["beginner", "intermediate", "advanced"]).optional(),
  price: z.number().min(0).optional(),
  thumbnail: z.string().url().optional().nullable(),
  published: z.boolean().optional(),
});

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);

  if (!session?.user || session.user.role !== "INSTRUCTOR") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const {id:courseId} = await params;

    // Verify ownership
    const existingCourse = await prisma.course.findUnique({
      where: { id: courseId },
      select: { instructorId: true },
    });

    if (!existingCourse || existingCourse.instructorId !== session.user.id) {
      return NextResponse.json(
        { error: "Course not found or not owned by you" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const validated = updateCourseSchema.parse(body);

    const updatedCourse = await prisma.course.update({
      where: { id: courseId },
      data: validated,
    });

    return NextResponse.json(updatedCourse);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues }, { status: 400 });
    }

    console.error("Update course error:", error);
    return NextResponse.json(
      { error: "Failed to update course" },
      { status: 500 }
    );
  }
}
```

## 📄 app\api\notifications\create\route.ts
```typescript
// app/api/notifications/create/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Pusher from "pusher";

const pusher = new Pusher({
  appId: process.env.PUSHER_APP_ID!,
  key: process.env.NEXT_PUBLIC_PUSHER_KEY!,
  secret: process.env.PUSHER_SECRET!,
  cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
  useTLS: true,
});

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { type, title, message, url, data } = body;

    if (!type || !title || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Create in database
    const notification = await prisma.notification.create({
      data: {
        userId: session.user.id,
        type,
        title,
        message,
        url: url || null,
        data: data ? JSON.stringify(data) : null,
        read: false,
      },
    });

    // Publish to user's private channel
    await pusher.trigger(`private-user-${session.user.id}`, "new-notification", notification);

    return NextResponse.json({ success: true, notification });
  } catch (error) {
    console.error("Create notification error:", error);
    return NextResponse.json({ error: "Failed to create notification" }, { status: 500 });
  }
}
```

## 📄 app\api\notifications\read-all\route.ts
```typescript
// app/api/notifications/read-all/route.ts
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function PATCH() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await prisma.notification.updateMany({
    where: { userId: session.user.id, read: false },
    data: { read: true },
  });

  return NextResponse.json({ success: true });
}
```

## 📄 app\api\notifications\route.ts
```typescript
// app/api/notifications/route.ts
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const limit = parseInt(searchParams.get("limit") || "10");

  // Explicitly type the base 'where' clause
  const baseWhere: Prisma.NotificationWhereInput = { userId: session.user.id };

  const [notifications, unreadCount] = await Promise.all([
    prisma.notification.findMany({
      where: baseWhere,
      orderBy: { createdAt: "desc" },
      take: limit,
    }),
    prisma.notification.count({
      where: { ...baseWhere, read: false }, // Spread to add 'read' safely
    }),
  ]);

  return NextResponse.json({ notifications, unreadCount });
}
```

## 📄 app\api\notifications\sse\route.ts
```typescript
// app/api/notifications/sse/route.ts
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const stream = new ReadableStream({
    async start(controller) {
      // Send initial notifications
      controller.enqueue(`data: ${JSON.stringify({ type: "init" })}\n\n`);
      
      // Keep connection alive (production: use Redis pub/sub)
      const interval = setInterval(() => {
        controller.enqueue(`data: ${JSON.stringify({ type: "heartbeat" })}\n\n`);
      }, 30000);

      request.signal.addEventListener("abort", () => {
        clearInterval(interval);
        controller.close();
      });
    },
  });

  return new NextResponse(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      "Connection": "keep-alive",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
```

## 📄 app\api\notifications\[id]\read\route.ts
```typescript
// app/api/notifications/[id]/read/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> } // ← Next.js 15+ correct signature
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Await the params Promise
    const params = await context.params;
    const id = params.id;

    // Find notification
    const notification = await prisma.notification.findUnique({
      where: { id },
    });

    if (!notification || notification.userId !== session.user.id) {
      return NextResponse.json({ error: "Not found or forbidden" }, { status: 403 });
    }

    // Mark as read
    await prisma.notification.update({
      where: { id },
      data: { read: true },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Mark as read error:", error);
    return NextResponse.json({ error: "Failed to mark as read" }, { status: 500 });
  }
}
```

## 📄 app\api\profile\route.ts
```typescript
// app/api/profile/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import bcrypt from "bcryptjs";

// GET /api/profile - Get logged-in user profile
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        image: true,
        bio: true,
        createdAt: true,
        updatedAt: true,
        _count: {
          select: {
            courses: true,
            enrollments: true,
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch profile" }, { status: 500 });
  }
}

// PUT /api/profile - Update profile
export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const updateData: any = {
      name: body.name,
      bio: body.bio,
      image: body.image,
    };

    // Update password if provided
    if (body.password && body.password.length >= 6) {
      updateData.password = await bcrypt.hash(body.password, 10);
    }

    const updatedUser = await prisma.user.update({
      where: { id: session.user.id },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        image: true,
        bio: true,
      },
    });

    return NextResponse.json(updatedUser);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update profile" }, { status: 500 });
  }
}
```

## 📄 app\api\pusher\auth\route.ts
```typescript
// app/api/pusher/auth/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Pusher from "pusher";

const pusher = new Pusher({
  appId: process.env.PUSHER_APP_ID!,
  key: process.env.NEXT_PUBLIC_PUSHER_KEY!,
  secret: process.env.PUSHER_SECRET!,
  cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
  useTLS: true,
});

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { socket_id, channel_name } = body;

    if (!socket_id || !channel_name) {
      return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
    }

    if (channel_name === `private-user-${session.user.id}`) {
      const authResponse = pusher.authorizeChannel(socket_id, channel_name, {
        user_id: session.user.id,
        user_info: {
          name: session.user.name || session.user.email?.split("@")[0] || "User",
          image: session.user.image || null,
        },
      });

      return NextResponse.json(authResponse);
    }

    return NextResponse.json({ error: "Forbidden channel" }, { status: 403 });
  } catch (error) {
    console.error("Pusher auth error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
```

## 📄 app\api\sentry-example-api\route.ts
```typescript
import * as Sentry from "@sentry/nextjs";
export const dynamic = "force-dynamic";

class SentryExampleAPIError extends Error {
  constructor(message: string | undefined) {
    super(message);
    this.name = "SentryExampleAPIError";
  }
}

// A faulty API route to test Sentry's error monitoring
export function GET() {
  Sentry.logger.info("Sentry example API called");
  throw new SentryExampleAPIError(
    "This error is raised on the backend called by the example page.",
  );
}
```

## 📄 app\api\stripe\checkout\route.ts
```typescript
// app/api/stripe/checkout/route.ts
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-12-15.clover",
});

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { courseId } = await request.json();

  const course = await prisma.course.findUnique({
    where: { id: courseId },
    select: { id: true, title: true, price: true, thumbnail: true, published: true },
  });

  if (!course || !course.published) {
    return NextResponse.json({ error: "Course not available" }, { status: 404 });
  }

  if (course.price === 0) {
    // Free course - direct enrollment
    await prisma.enrollment.upsert({
      where: {
        userId_courseId: {
          userId: session.user.id,
          courseId,
        },
      },
      update: {},
      create: {
        userId: session.user.id,
        courseId,
        progress: 0,
        pricePaid: 0,
      },
    });

    return NextResponse.json({ url: `/learn/${courseId}` });
  }

  // Paid course
  const stripeSession = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: course.title,
            images: course.thumbnail ? [course.thumbnail] : undefined,
          },
          unit_amount: Math.round(course.price * 100),
        },
        quantity: 1,
      },
    ],
    mode: "payment",
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/courses/${courseId}`,
    metadata: {
      userId: session.user.id,
      courseId: course.id,
      price: course.price.toString(),
    },
  });

  return NextResponse.json({ url: stripeSession.url });
}
```

## 📄 app\api\stripe\webhook\route.ts
```typescript
// app/api/stripe/webhook/route.ts
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import logger from "@/lib/logger";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-12-15.clover",
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: Request) {
  const body = await request.text();

  const headerList = await headers();
  const sig = headerList.get("stripe-signature");

  if (!sig) {
    logger.error("Missing stripe-signature header");
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
  } catch (err: any) {
    logger.error("Webhook signature verification failed:", err.message);
    return NextResponse.json(
      { error: "Webhook Error: Invalid signature" },
      { status: 400 }
    );
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    const userId = session.metadata?.userId;
    const courseId = session.metadata?.courseId;
    const amount = session.amount_total ? session.amount_total / 100 : 0;

    if (!userId || !courseId) {
      logger.error("Missing metadata in checkout session");
      return NextResponse.json({ error: "Missing metadata" }, { status: 400 });
    }

    const existing = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: { userId, courseId },
      },
    });

    if (existing?.paymentIntentId === session.payment_intent) {
      return NextResponse.json({ received: true });
    }

    const platformFee = amount * 0.2;
    const instructorEarning = amount - platformFee;

    await prisma.enrollment.upsert({
      where: { userId_courseId: { userId, courseId } },
      update: {
        pricePaid: amount,
        paymentIntentId: session.payment_intent as string,
        platformFee,
        instructorEarning,
      },
      create: {
        userId,
        courseId,
        pricePaid: amount,
        paymentIntentId: session.payment_intent as string,
        platformFee,
        instructorEarning,
        progress: 0,
      },
    });

    logger.info(`Enrollment created for user ${userId} in course ${courseId}`);
  }

  return NextResponse.json({ received: true });
}

// ← This is the new correct way (replaces old config export)
export const bodyParser = false;
```

## 📄 app\api\test-notification\route.ts
```typescript
//
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  const data = await request.json();
  
  const notification = await prisma.notification.create({
    data: {
      type: data.type,
      title: data.title,
      message: data.message,
      url: data.url,
      userId: "69669f03cfe7e1ce6a549bdb",
      read: false,
    }
  });

  return NextResponse.json({ success: true, notification });
}
```

## 📄 app\api\testimonials\route.ts
```typescript
// app/api/testimonials/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const testimonials = await prisma.testimonial.findMany({
      where: { approved: true },
      orderBy: { createdAt: "desc" },
      take: 6,
      select: {
        id: true,
        name: true,
        role: true,
        content: true,
        rating: true,
        avatar: true,
      },
    });

    return NextResponse.json(testimonials);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch testimonials" }, { status: 500 });
  }
}
```

## 📄 app\api\uploadthing\route.ts
```typescript
// app/api/uploadthing/route.ts

import { createRouteHandler } from "uploadthing/next";
import { ourFileRouter } from "@/lib/uploadthing";

export const { GET, POST } = createRouteHandler({
  router: ourFileRouter,
});
```

## 📄 app\contact\MapComponent.tsx
```tsx
// app/contact/MapComponent.tsx
'use client';

import { useEffect, useRef } from 'react';

const MapComponent = () => {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mapInstance: google.maps.Map | null = null;
    let abortController = new AbortController();

    const initMap = async () => {
      try {
        // Modern Google Maps v3.54+ - use importLibrary instead of deprecated Loader
        const { Map } = await google.maps.importLibrary('maps') as any;
        const { AdvancedMarkerElement } = await google.maps.importLibrary('marker') as any;

        if (!mapRef.current) return;

        // Initialize map
        mapInstance = new Map(mapRef.current, {
          zoom: 15,
          center: { lat: 27.7172, lng: 85.3240 }, // Kathmandu
          mapId: 'DEMO_MAP_ID', // Optional - create in Google Cloud Console
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false,
        });

        // Custom marker (AdvancedMarkerElement replaces deprecated Marker)
        const marker = new AdvancedMarkerElement({
          map: mapInstance,
          position: { lat: 27.7172, lng: 85.3240 },
          title: 'LearnHub Office',
          gmpDraggable: false,
        });

      } catch (error) {
        console.error('Google Maps failed to load:', error);
      }
    };

    initMap();

    return () => {
      abortController.abort();
      if (mapInstance) {
        google.maps.event.clearInstanceListeners(mapInstance);
      }
    };
  }, []);

  return (
    <div 
      ref={mapRef}
      style={{ width: '100%', height: '100%', minHeight: '300px' }}
      className="w-full h-full rounded-lg"
    />
  );
};

export default MapComponent;
```

## 📄 app\contact\page.tsx
```tsx
// app/contact/page.tsx
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin, Send, Clock, GraduationCap, BookOpen, Users, Award } from "lucide-react";
import MapComponent from './MapComponent';

export const metadata: Metadata = {
  title: "Contact Us | LearnHub LMS - Nepal's #1 Learning Platform",
  description: "Get support for courses, payments (eSewa/Khalti), technical issues, instructor partnerships, or student inquiries. Kathmandu-based team.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-emerald-50 py-8 sm:py-12 lg:py-16">
      <div className="container px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* LMS Hero Header */}
        <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
            <GraduationCap className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-primary tracking-wide">📍 Kathmandu, Nepal</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-gray-900 via-indigo-900 to-emerald-700 bg-clip-text text-transparent mb-6 leading-tight">
            Let's Connect
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Course issues? eSewa payments? Instructor partnerships? Our Kathmandu team responds within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 xl:gap-10">
          {/* Left Column - Contact Info (LMS Specific) */}
          <div className="xl:col-span-4 space-y-6">
            {/* Main Contact Card */}
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 h-fit">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center gap-3">
                  <MapPin className="h-7 w-7 text-primary flex-shrink-0" />
                  LearnHub Nepal
                </CardTitle>
                <CardDescription className="text-base">
                  Bagmati Province HQ - Fast Nepal-time support
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                {/* Email - LMS Specific */}
                <div className="group flex items-start gap-4 p-4 rounded-2xl hover:bg-indigo-50/50 transition-all duration-200 border hover:border-primary/20">
                  <div className="p-3 bg-gradient-to-br from-primary to-indigo-500 rounded-xl group-hover:scale-105 transition-all">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-lg mb-1">Student Support</h4>
                    <p className="text-sm font-mono text-primary">support@learnhub.com.np</p>
                    <p className="text-xs text-muted-foreground mt-1">Courses • eSewa • Certificates</p>
                  </div>
                </div>

                {/* Phone - Nepal Specific */}
                <div className="group flex items-start gap-4 p-4 rounded-2xl hover:bg-indigo-50/50 transition-all duration-200 border hover:border-primary/20">
                  <div className="p-3 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl group-hover:scale-105 transition-all">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-lg mb-1">Call Anytime</h4>
                    <p className="text-lg font-bold text-emerald-600 leading-tight">+977 980-123-4567</p>
                    <p className="text-xs text-muted-foreground">9AM-6PM (NPT) • 7 days</p>
                  </div>
                </div>

                {/* Hours - Nepal Time */}
                <div className="group flex items-start gap-4 p-4 rounded-2xl hover:bg-indigo-50/50 transition-all duration-200 border hover:border-primary/20">
                  <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl group-hover:scale-105 transition-all">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Support Hours</h4>
                    <p className="text-sm text-muted-foreground">
                      Mon-Fri: <span className="font-semibold">9AM - 7PM NPT</span><br />
                      Sat-Sun: <span className="font-semibold">10AM - 5PM NPT</span>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* LMS Quick Links */}
            <Card className="border-0 shadow-xl bg-gradient-to-br from-indigo-500/5 to-emerald-500/5 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <BookOpen className="h-6 w-6" />
                  Quick Help
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pt-2">
                {[
                  { icon: GraduationCap, text: "Course Access Issues", href: "/support/courses" },
                  { icon: Users, text: "Payment (eSewa/Khalti)", href: "/support/payments" },
                  { icon: Award, text: "Certificates", href: "/support/certificates" },
                ].map(({ icon: Icon, text, href }, i) => (
                  <Button key={i} variant="ghost" className="w-full justify-start h-14 px-4 rounded-xl hover:bg-white/50 transition-all group" asChild>
                    <a href={href} className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                      <span className="text-left">{text}</span>
                    </a>
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Map - Centered */}
          <div className="xl:col-span-4 row-span-2">
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm h-full hover:shadow-2xl transition-all min-h-[450px]">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Find Us in Kathmandu
                </CardTitle>
                <CardDescription className="text-base">Bagmati Province, Nepal</CardDescription>
              </CardHeader>
              <CardContent className="p-1 h-72 sm:h-80 lg:h-96 rounded-2xl overflow-hidden">
                <MapComponent />
              </CardContent>
            </Card>
          </div>

          {/* Form - Right Column */}
          <div className="xl:col-span-4 space-y-6">
            {/* Form Card */}
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 h-fit">
              <CardHeader>
                <CardTitle className="text-2xl sm:text-3xl font-bold text-gray-900">Get Fast Help</CardTitle>
                <CardDescription className="text-lg leading-relaxed">
                  Course enrollment? Payment stuck? Technical support? Describe your issue below.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <form className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-foreground">Full Name *</label>
                      <Input placeholder="e.g. Ram Bahadur" className="h-12" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-foreground">Email/Phone *</label>
                      <Input placeholder="ram@email.com or 9801234567" className="h-12" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">Issue Type *</label>
                    <Input placeholder="Course enrollment, eSewa payment, certificate..." className="h-12" required />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">Describe Your Issue</label>
                    <Textarea 
                      placeholder="Tell us exactly what happened..." 
                      rows={4} 
                      className="min-h-[120px] resize-none"
                      required 
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-primary to-indigo-600 hover:from-primary/90 hover:to-indigo-600/90 shadow-lg hover:shadow-xl transition-all duration-200">
                    <Send className="mr-3 h-5 w-5" />
                    Send Support Request
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Nepal Social */}
            <Card className="border-0 shadow-xl bg-gradient-to-r from-indigo-500/10 via-white/50 to-emerald-500/10">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900">Connect Nepal</CardTitle>
              </CardHeader>
              <CardContent className="flex gap-3 p-0 pt-4 pb-6">
                {[
                  { href: "https://facebook.com/learnhubnepal", icon: "M9.198 21.5h4.004v-8.5h2.74l.411-3.5h-3.151V7c0-.995.284-1.672 1.7-1.672h1.815V1.5h-2.74C11.07 1.5 9.198 3.373 9.198 6.5v2.5H7.198v3.5h2v8.5z", label: "Facebook" },
                  { href: "https://tiktok.com/@learnhubnepal", icon: "M12.53.02C13.24 0 14 1.53 14 3.37V11.5H9.36V6.7c0-.88.64-1.63 1.5-1.63.84 0 1.53.64 1.53 1.63v1.17H9.36V5.27c0-.41.34-.75.76-.75s.76.34.76.75v4.48h1.41Z", label: "TikTok" },
                  { href: "https://youtube.com/@learnhubnepal", icon: "M21.543 6.498C22 8.28 22 12 22 12s-.457 3.72-1.457 5.502A3 3 0 0 1 18 19H6a3 3 0 0 1-2.086-5.498C4.457 15.72 4 12 4 12s.457-3.72 1.457-5.502A3 3 0 0 1 6 5h12a3 3 0 0 1 2.543 1.498Z", label: "YouTube" },
                ].map(({ href, icon, label }, i) => (
                  <Button key={i} variant="outline" size="lg" className="h-16 flex-1 group border-2 hover:bg-white hover:border-primary/50 transition-all" asChild>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
                      <svg className="h-6 w-6 group-hover:scale-110 transition-all" fill="currentColor" viewBox="0 0 24 24">
                        <path d={icon} />
                      </svg>
                      <span className="sr-only">{label}</span>
                    </a>
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
```

## 📄 app\error.tsx
```tsx
// app/error.tsx
"use client";

import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
      <div className="max-w-md w-full text-center space-y-6">
        <Alert variant="destructive">
          <AlertCircle className="h-5 w-5" />
          <AlertTitle>Something went wrong!</AlertTitle>
          <AlertDescription className="mt-2">
            {error.message || "An unexpected error occurred."}
          </AlertDescription>
        </Alert>

        <div className="space-y-4">
          <Button onClick={() => reset()} variant="outline" className="w-full">
            Try again
          </Button>
          <Button asChild variant="default" className="w-full">
            <a href="/">Go to Homepage</a>
          </Button>
        </div>
      </div>
    </div>
  );
}
```

## 📄 app\global-error.tsx
```tsx
// app/global-error.tsx
"use client";

import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
        <div className="max-w-md w-full text-center space-y-6">
          <h2 className="text-2xl font-bold text-destructive">Something went wrong!</h2>
          <p className="text-muted-foreground">
            {error.message || "A critical error occurred on the server."}
          </p>
          <div className="space-y-4">
            <Button onClick={() => reset()} variant="outline" className="w-full">
              Try again
            </Button>
            <Button asChild variant="default" className="w-full">
              <a href="/">Go to Homepage</a>
            </Button>
          </div>
        </div>
      </body>
    </html>
  );
}
```

## 📄 app\globals.css
```css
/* app/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Define CSS variables for light & dark mode */
:root {
  --radius: 0.625rem;

  /* Light mode defaults */
  --color-background: oklch(1 0 0);
  --color-foreground: oklch(0.145 0 0);
  --color-card: oklch(1 0 0);
  --color-card-foreground: oklch(0.145 0 0);
  --color-popover: oklch(1 0 0);
  --color-popover-foreground: oklch(0.145 0 0);
  --color-primary: oklch(0.62 0.25 260); /* example primary - adjust hue/chroma/lightness */
  --color-primary-foreground: oklch(0.985 0 0);
  --color-secondary: oklch(0.97 0 0);
  --color-secondary-foreground: oklch(0.205 0 0);
  --color-muted: oklch(0.97 0 0);
  --color-muted-foreground: oklch(0.556 0 0);
  --color-accent: oklch(0.97 0 0);
  --color-accent-foreground: oklch(0.205 0 0);
  --color-destructive: oklch(0.577 0.245 27.325);
  --color-border: oklch(0.922 0 0);
  --color-input: oklch(0.922 0 0);
  --color-ring: oklch(0.708 0 0);

  /* RGB version of primary for opacity in gradients (used in bg-gradient-radial) */
  --primary-rgb: 59 130 246; /* RGB of your --color-primary - update if you change primary */
}

.dark {
  --color-background: oklch(0.145 0 0);
  --color-foreground: oklch(0.985 0 0);
  --color-card: oklch(0.205 0 0);
  --color-card-foreground: oklch(0.985 0 0);
  --color-popover: oklch(0.205 0 0);
  --color-popover-foreground: oklch(0.985 0 0);
  --color-primary: oklch(0.68 0.2 260); /* slightly brighter in dark mode - optional */
  --color-primary-foreground: oklch(0.205 0 0);
  --color-secondary: oklch(0.269 0 0);
  --color-secondary-foreground: oklch(0.985 0 0);
  --color-muted: oklch(0.269 0 0);
  --color-muted-foreground: oklch(0.708 0 0);
  --color-accent: oklch(0.269 0 0);
  --color-accent-foreground: oklch(0.985 0 0);
  --color-destructive: oklch(0.704 0.191 22.216);
  --color-border: oklch(1 0 0 / 10%);
  --color-input: oklch(1 0 0 / 15%);
  --color-ring: oklch(0.556 0 0);
}

/* Base styles */
@layer base {
  * {
    @apply border-border;
  }

  *:focus-visible {
    @apply outline-none ring-2 ring-ring ring-offset-2 ring-offset-background;
  }

  body {
    @apply bg-background text-foreground font-sans antialiased;
  }
}

/* Custom utilities (e.g. your radial gradient) */
@layer utilities {
  .bg-gradient-radial {
    background-image: radial-gradient(
      circle at 20% 80%,
      rgba(var(--primary-rgb), 0.3) 0%,
      transparent 50%
    );
  }
}
```

## 📄 app\layout.tsx
```tsx
// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import clsx from "clsx";

import { Providers } from "./providers";
import "./globals.css";
import { Toaster } from "sonner";
import { UploadThingProvider } from "@/providers/UploadThingProvider";
import NotificationBell from "@/components/layout/NotificationBell";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";

// Fonts
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

// Root metadata (base for all pages)
export const metadata: Metadata = {
  title: {
    default: "LearnHub LMS - Online Learning Platform",
    template: "%s | LearnHub LMS", // pages can override with their title
  },
  description: "A modern multi-vendor Learning Management System with expert-led courses, AI tutor, certificates & more.",
  keywords: ["online learning", "courses", "education", "LMS", "e-learning", "certificates"],
  authors: [{ name: "Md", url: "https://yourwebsite.com" }], // Updated with your name
  creator: "Md",
  publisher: "LearnHub LMS",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://localhost:3000"),
  openGraph: {
    title: "LearnHub LMS",
    description: "Master new skills with expert instructors and AI-powered learning.",
    url: "/",
    siteName: "LearnHub LMS",
    images: [
      {
        url: "/og-image.jpg", // Add real 1200x630 image in /public/
        width: 1200,
        height: 630,
        alt: "LearnHub LMS Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LearnHub LMS",
    description: "Modern multi-vendor online learning platform.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png", // optional: add 180x180 PNG
  }, 
};

// Viewport (separate export - recommended by Next.js)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" }, // slate-900
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={clsx(inter.variable, GeistSans.className)}>
      <head>
        {/* Preconnect to important domains for faster loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={inter.className}>
        <Providers>
          <UploadThingProvider>          
            {children}         
            </UploadThingProvider>
          <Toaster richColors position="top-right" />
          {/* Global notification bell (can be moved to Header/Navbar if preferred) */}
          <NotificationBell />
        </Providers>
      </body>
    </html>
  );
}
```

## 📄 app\not-found.tsx
```tsx
// app/not-found.tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
      <div className="text-center space-y-6 max-w-md">
        <h1 className="text-6xl md:text-8xl font-bold text-primary">404</h1>
        <h2 className="text-2xl md:text-3xl font-semibold">Page Not Found</h2>
        <p className="text-muted-foreground text-lg">
          Sorry, we couldn't find the page you're looking for.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg">
            <Link href="/">Go Home</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/courses">Browse Courses</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
```

## 📄 app\providers.tsx
```tsx
// app/providers.tsx
"use client";

import { Provider } from "react-redux";
import { store } from "@/store/store";
import { ThemeProvider } from "next-themes";
import { SessionProvider } from "next-auth/react";
import { useEffect, useState } from "react";

export function Providers({ children, session }: { children: React.ReactNode; session?: any }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div style={{ 
        visibility: 'hidden', 
        height: '100vh', 
        width: '100vw' 
      }}>
        <SessionProvider session={session}>
          <Provider store={store}>
            {children}
          </Provider>
        </SessionProvider>
      </div>
    );
  }

  return (
    <SessionProvider session={session}>
      <Provider store={store}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </Provider>
    </SessionProvider>
  );
}
```

## 📄 app\robots.ts
```typescript
// app/robots.ts
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api", "/instructor"],
    },
    sitemap: `${process.env.NEXT_PUBLIC_APP_URL}/sitemap.xml`,
  };
}
```

## 📄 app\sentry-example-page\page.tsx
```tsx
"use client";

import * as Sentry from "@sentry/nextjs";
import Head from "next/head";
import { useEffect, useState } from "react";

class SentryExampleFrontendError extends Error {
  constructor(message: string | undefined) {
    super(message);
    this.name = "SentryExampleFrontendError";
  }
}

export default function Page() {
  const [hasSentError, setHasSentError] = useState(false);
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    Sentry.logger.info("Sentry example page loaded");
    async function checkConnectivity() {
      const result = await Sentry.diagnoseSdkConnectivity();
      setIsConnected(result !== "sentry-unreachable");
    }
    checkConnectivity();
  }, []);

  return (
    <div>
      <Head>
        <title>sentry-example-page</title>
        <meta name="description" content="Test Sentry for your Next.js app!" />
      </Head>

      <main>
        <div className="flex-spacer" />
        <svg
          height="40"
          width="40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Sentry logo"
        >
          <path
            d="M21.85 2.995a3.698 3.698 0 0 1 1.353 1.354l16.303 28.278a3.703 3.703 0 0 1-1.354 5.053 3.694 3.694 0 0 1-1.848.496h-3.828a31.149 31.149 0 0 0 0-3.09h3.815a.61.61 0 0 0 .537-.917L20.523 5.893a.61.61 0 0 0-1.057 0l-3.739 6.494a28.948 28.948 0 0 1 9.63 10.453 28.988 28.988 0 0 1 3.499 13.78v1.542h-9.852v-1.544a19.106 19.106 0 0 0-2.182-8.85 19.08 19.08 0 0 0-6.032-6.829l-1.85 3.208a15.377 15.377 0 0 1 6.382 12.484v1.542H3.696A3.694 3.694 0 0 1 0 34.473c0-.648.17-1.286.494-1.849l2.33-4.074a8.562 8.562 0 0 1 2.689 1.536L3.158 34.17a.611.611 0 0 0 .538.917h8.448a12.481 12.481 0 0 0-6.037-9.09l-1.344-.772 4.908-8.545 1.344.77a22.16 22.16 0 0 1 7.705 7.444 22.193 22.193 0 0 1 3.316 10.193h3.699a25.892 25.892 0 0 0-3.811-12.033 25.856 25.856 0 0 0-9.046-8.796l-1.344-.772 5.269-9.136a3.698 3.698 0 0 1 3.2-1.849c.648 0 1.285.17 1.847.495Z"
            fill="currentcolor"
          />
        </svg>
        <h1>sentry-example-page</h1>

        <p className="description">
          Click the button below, and view the sample error on the Sentry{" "}
          <a
            target="_blank"
            rel="noopener"
            href="https://indivisual-wo.sentry.io/issues/?project=4510674344935424"
          >
            Issues Page
          </a>
          . For more details about setting up Sentry,{" "}
          <a
            target="_blank"
            rel="noopener"
            href="https://docs.sentry.io/platforms/javascript/guides/nextjs/"
          >
            read our docs
          </a>
          .
        </p>

        <button
          type="button"
          onClick={async () => {
            Sentry.logger.info("User clicked the button, throwing a sample error");
            await Sentry.startSpan(
              {
                name: "Example Frontend/Backend Span",
                op: "test",
              },
              async () => {
                const res = await fetch("/api/sentry-example-api");
                if (!res.ok) {
                  setHasSentError(true);
                }
              },
            );
            throw new SentryExampleFrontendError(
              "This error is raised on the frontend of the example page.",
            );
          }}
          disabled={!isConnected}
        >
          <span>Throw Sample Error</span>
        </button>

        {hasSentError ? (
          <p className="success">Error sent to Sentry.</p>
        ) : !isConnected ? (
          <div className="connectivity-error">
            <p>
              It looks like network requests to Sentry are being blocked, which
              will prevent errors from being captured. Try disabling your
              ad-blocker to complete the test.
            </p>
          </div>
        ) : (
          <div className="success_placeholder" />
        )}

        <div className="flex-spacer" />
      </main>

      <style>{`
        main {
          display: flex;
          min-height: 100vh;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 16px;
          padding: 16px;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif;
        }

        h1 {
          padding: 0px 4px;
          border-radius: 4px;
          background-color: rgba(24, 20, 35, 0.03);
          font-family: monospace;
          font-size: 20px;
          line-height: 1.2;
        }

        p {
          margin: 0;
          font-size: 20px;
        }

        a {
          color: #6341F0;
          text-decoration: underline;
          cursor: pointer;

          @media (prefers-color-scheme: dark) {
            color: #B3A1FF;
          }
        }

        button {
          border-radius: 8px;
          color: white;
          cursor: pointer;
          background-color: #553DB8;
          border: none;
          padding: 0;
          margin-top: 4px;

          & > span {
            display: inline-block;
            padding: 12px 16px;
            border-radius: inherit;
            font-size: 20px;
            font-weight: bold;
            line-height: 1;
            background-color: #7553FF;
            border: 1px solid #553DB8;
            transform: translateY(-4px);
          }

          &:hover > span {
            transform: translateY(-8px);
          }

          &:active > span {
            transform: translateY(0);
          }

          &:disabled {
	            cursor: not-allowed;
	            opacity: 0.6;

	            & > span {
	              transform: translateY(0);
	              border: none
	            }
	          }
        }

        .description {
          text-align: center;
          color: #6E6C75;
          max-width: 500px;
          line-height: 1.5;
          font-size: 20px;

          @media (prefers-color-scheme: dark) {
            color: #A49FB5;
          }
        }

        .flex-spacer {
          flex: 1;
        }

        .success {
          padding: 12px 16px;
          border-radius: 8px;
          font-size: 20px;
          line-height: 1;
          background-color: #00F261;
          border: 1px solid #00BF4D;
          color: #181423;
        }

        .success_placeholder {
          height: 46px;
        }

        .connectivity-error {
          padding: 12px 16px;
          background-color: #E50045;
          border-radius: 8px;
          width: 500px;
          color: #FFFFFF;
          border: 1px solid #A80033;
          text-align: center;
          margin: 0;
        }

        .connectivity-error a {
          color: #FFFFFF;
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}
```

## 📄 app\sitemap.ts
```typescript
// app/sitemap.ts
import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://yourlms.com";

  const courses = await prisma.course.findMany({
    where: { published: true },
    select: { id: true, updatedAt: true },
  });

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/courses`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    ...courses.map((course) => ({
      url: `${baseUrl}/courses/${course.id}`,
      lastModified: course.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
```

## 📄 components\admin\AdminDashboard.tsx
```tsx
// components/admin/AdminDashboard.tsx
"use client";

import { useEffect, useState } from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import DashboardLayout from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, BookOpen, DollarSign, TrendingUp, AlertCircle, Settings } from "lucide-react";
import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Skeleton } from "@/components/ui/skeleton";

interface Stats {
  totalUsers: number;
  totalCourses: number;
  totalEnrollments: number;
  pendingCourses: number;
  chartData: { month: string; revenue: number }[];
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchStats() {
      try {
        const session = await getServerSession(authOptions);
        if (!session || session.user.role !== "ADMIN") {
          window.location.href = "/";
          return;
        }

        const [totalUsers, totalCourses, totalEnrollments, pendingCourses, revenueData] = await Promise.all([
          prisma.user.count(),
          prisma.course.count(),
          prisma.enrollment.count(),
          prisma.course.count({ where: { published: false } }),
          prisma.enrollment.groupBy({
            by: ["enrolledAt"],
            _sum: { pricePaid: true },
            orderBy: { enrolledAt: "desc" },
            take: 6,
          }),
        ]);

        const chartData = revenueData.map((item) => ({
          month: new Date(item.enrolledAt).toLocaleString("default", { month: "short" }),
          revenue: item._sum.pricePaid || 0,
        }));

        setStats({ totalUsers, totalCourses, totalEnrollments, pendingCourses, chartData });
      } catch (err: any) {
        setError(err.message || "Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="container mx-auto py-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-32 w-full rounded-xl" />
            ))}
          </div>
          <Skeleton className="h-96 w-full rounded-xl" />
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="container mx-auto py-8">
          <Card className="border-destructive">
            <CardHeader>
              <CardTitle className="text-destructive">Error</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{error}</p>
              <Button variant="outline" onClick={() => window.location.reload()}>
                Retry
              </Button>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="container mx-auto py-6 md:py-8 px-4 md:px-6 space-y-6 md:space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Admin Dashboard</h1>
            <p className="text-muted-foreground text-sm md:text-base mt-1">
              Platform overview & management
            </p>
          </div>
          <Button asChild size="sm" variant="outline">
            <Link href="/dashboard/settings">
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </Link>
          </Button>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <StatCard
            title="Total Users"
            value={stats!.totalUsers.toLocaleString()}
            icon={<Users className="h-5 w-5 text-blue-600" />}
            bgColor="bg-blue-50 dark:bg-blue-950"
          />
          <StatCard
            title="Total Courses"
            value={stats!.totalCourses.toLocaleString()}
            icon={<BookOpen className="h-5 w-5 text-green-600" />}
            bgColor="bg-green-50 dark:bg-green-950"
          />
          <StatCard
            title="Enrollments"
            value={stats!.totalEnrollments.toLocaleString()}
            icon={<DollarSign className="h-5 w-5 text-purple-600" />}
            bgColor="bg-purple-50 dark:bg-purple-950"
          />
          <StatCard
            title="Pending Courses"
            value={stats!.pendingCourses.toLocaleString()}
            icon={<AlertCircle className="h-5 w-5 text-amber-600" />}
            bgColor="bg-amber-50 dark:bg-amber-950"
          />
        </div>

        {/* Revenue Chart */}
        <Card className="border-none shadow-lg">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Revenue Trend</CardTitle>
                <CardDescription>Last 6 months</CardDescription>
              </div>
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats!.chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}`} />
                  <Tooltip
                    formatter={(value) => [`$${value}`, "Revenue"]}
                    labelStyle={{ fontWeight: "bold" }}
                    contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
                  />
                  <Bar dataKey="revenue" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <ActionCard
            title="Manage Users"
            description="View and manage all platform users"
            href="/dashboard/admin/users"
            icon={<Users className="h-6 w-6 text-blue-600" />}
            color="bg-blue-50 dark:bg-blue-950 hover:bg-blue-100 dark:hover:bg-blue-900"
          />
          <ActionCard
            title="Review Courses"
            description={`Pending: ${stats!.pendingCourses}`}
            href="/dashboard/admin/courses"
            icon={<BookOpen className="h-6 w-6 text-green-600" />}
            color="bg-green-50 dark:bg-green-950 hover:bg-green-100 dark:hover:bg-green-900"
          />
          <ActionCard
            title="Platform Settings"
            description="Configure global settings & policies"
            href="/dashboard/settings"
            icon={<Settings className="h-6 w-6 text-purple-600" />}
            color="bg-purple-50 dark:bg-purple-950 hover:bg-purple-100 dark:hover:bg-purple-900"
          />
        </div>
      </div>
    </DashboardLayout>
  );
}

// Reusable Stat Card
function StatCard({
  title,
  value,
  icon,
  bgColor,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  bgColor: string;
}) {
  return (
    <Card className={`${bgColor} border-none shadow-sm hover:shadow transition-shadow`}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl md:text-3xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}

// Reusable Action Card
function ActionCard({
  title,
  description,
  href,
  icon,
  color,
}: {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <Card className={`${color} border-none shadow-sm hover:shadow-md transition-all`}>
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-lg">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground mb-4">{description}</p>
        <Button asChild variant="outline" className="w-full">
          <Link href={href}>Go to {title}</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
```

## 📄 components\admin\bulk-actions.tsx
```tsx
// components/admin/bulk-actions.tsx
"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CheckSquare, Square, Download, Trash2, UserCheck, UserX, Mail, Edit3 } from "lucide-react";
import { toast } from "sonner";

interface BulkActionsProps {
  type: "users" | "courses";
  selectedIds: string[];
  onClearSelection: () => void;
  onRefresh: () => void;
}

export default function BulkActions({
  type,
  selectedIds,
  onClearSelection,
  onRefresh,
}: BulkActionsProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleBulkAction = async (action: string) => {
    if (selectedIds.length === 0) {
      toast.error("No items selected");
      return;
    }

    setIsProcessing(true);

    try {
      let endpoint = "";
      let body = { ids: selectedIds };

      switch (action) {
        case "delete":
          endpoint = `/api/admin/${type}/bulk-delete`;
          break;
        case "activate":
          endpoint = `/api/admin/${type}/bulk-activate`;
          break;
        case "deactivate":
          endpoint = `/api/admin/${type}/bulk-deactivate`;
          break;
        case "export":
          // Export functionality
          exportToCSV(selectedIds);
          return;
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        toast.success(`Bulk ${action} completed`);
        onClearSelection();
        onRefresh();
      } else {
        throw new Error("Bulk operation failed");
      }
    } catch (error) {
      toast.error("Bulk operation failed");
    } finally {
      setIsProcessing(false);
    }
  };

  const exportToCSV = (ids: string[]) => {
    // CSV export implementation
    toast.info("Export feature coming soon");
  };

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <CheckSquare className="h-4 w-4" />
        <span>{selectedIds.length} selected</span>
        <Button variant="ghost" size="sm" onClick={onClearSelection} className="h-6 px-2">
          Clear
        </Button>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" disabled={selectedIds.length === 0 || isProcessing}>
            Bulk Actions
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Actions</DropdownMenuLabel>

          {type === "users" && (
            <>
              <DropdownMenuItem onClick={() => handleBulkAction("activate")}>
                <UserCheck className="mr-2 h-4 w-4" />
                Activate Users
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleBulkAction("deactivate")}>
                <UserX className="mr-2 h-4 w-4" />
                Deactivate Users
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleBulkAction("send-email")}>
                <Mail className="mr-2 h-4 w-4" />
                Send Email
              </DropdownMenuItem>
            </>
          )}

          {type === "courses" && (
            <>
              <DropdownMenuItem onClick={() => handleBulkAction("publish")}>
                <Edit3 className="mr-2 h-4 w-4" />
                Publish Courses
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleBulkAction("unpublish")}>
                <Edit3 className="mr-2 h-4 w-4" />
                Unpublish Courses
              </DropdownMenuItem>
            </>
          )}

          <DropdownMenuSeparator />

          <DropdownMenuItem onClick={() => handleBulkAction("export")} className="text-blue-600">
            <Download className="mr-2 h-4 w-4" />
            Export to CSV
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem onClick={() => handleBulkAction("delete")} className="text-red-600">
            <Trash2 className="mr-2 h-4 w-4" />
            Delete Selected
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
```

## 📄 components\admin\CoursesTable.tsx
```tsx
// app/admin/CoursesTable/page.tsx
"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  DollarSign,
  Users,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Label } from "@/components/ui/label";

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    filterCourses();
  }, [courses, searchQuery, statusFilter]);

  const fetchCourses = async () => {
    try {
      const response = await fetch("/api/admin/courses");
      if (response.ok) {
        const data = await response.json();
        setCourses(data.courses || []);
      }
    } catch (error) {
      console.error("Error fetching courses:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterCourses = () => {
    let filtered = [...courses];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (course) =>
          course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          course.instructor.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    // Status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter((course) =>
        statusFilter === "published" ? course.published : !course.published,
      );
    }

    setFilteredCourses(filtered);
  };

  const handlePublishToggle = async (courseId: string, published: boolean) => {
    try {
      const response = await fetch(`/api/admin/courses/${courseId}/publish`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: !published }),
      });

      if (response.ok) {
        setCourses(
          courses.map((course) =>
            course.id === courseId ? { ...course, published: !published } : course,
          ),
        );
      }
    } catch (error) {
      console.error("Error toggling publish:", error);
    }
  };

  const handleDeleteCourse = async (courseId: string) => {
    if (!confirm("Are you sure you want to delete this course? This action cannot be undone.")) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/courses/${courseId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setCourses(courses.filter((course) => course.id !== courseId));
      }
    } catch (error) {
      console.error("Error deleting course:", error);
    }
  };

  if (isLoading) {
    return <div className="flex justify-center p-8">Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Course Management</h1>
        <p className="text-gray-600">Manage all courses on the platform</p>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <div>
              <Label htmlFor="status-filter">Status</Label>
              <select
                id="status-filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border rounded-md"
              >
                <option value="all">All Status</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>

            <div className="flex items-end">
              <Button className="w-full" onClick={filterCourses}>
                <Filter className="mr-2 h-4 w-4" />
                Apply Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Courses Table */}
      <Card>
        <CardHeader>
          <CardTitle>Courses ({filteredCourses.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Course</TableHead>
                <TableHead>Instructor</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Enrollments</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCourses.map((course) => (
                <TableRow key={course.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-16 rounded overflow-hidden">
                        <AvatarImage src={course.thumbnail} className="object-cover" />
                        <AvatarFallback>{course.title?.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium line-clamp-1">{course.title}</p>
                        <p className="text-sm text-gray-500 line-clamp-1">{course.category}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={course.instructor.image} />
                        <AvatarFallback>{course.instructor.name?.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{course.instructor.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <DollarSign className="h-4 w-4 mr-1" />
                      <span className="font-medium">{course.price}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1 text-gray-500" />
                      <span>{course._count?.enrollments || 0}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={course.published ? "default" : "secondary"}>
                      {course.published ? "Published" : "Draft"}
                    </Badge>
                  </TableCell>
                  <TableCell>{new Date(course.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Link href={`/courses/${course.id}`}>
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </Link>

                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handlePublishToggle(course.id, course.published)}
                      >
                        {course.published ? (
                          <XCircle className="h-4 w-4 text-yellow-600" />
                        ) : (
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        )}
                      </Button>

                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteCourse(course.id)}
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
```

## 📄 components\admin\PendingCoursesCard.tsx
```tsx
// components/admin/PendingCoursesCard.tsx
import { Badge } from "@/components/ui/badge";
import { AlertCircle } from "lucide-react";

export function PendingCoursesCard({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <div className="flex items-center gap-2 mt-2">
      <AlertCircle className="h-4 w-4 text-amber-500" />
      <Badge variant="secondary">{count} pending approval</Badge>
    </div>
  );
}
```

## 📄 components\admin\RevenueChart.tsx
```tsx
// components/admin/RevenueChart.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function RevenueChart({ data }: { data: any[] }) {
  const chartData = data.reverse().map((item: any) => ({
    month: new Date(item.month).toLocaleDateString("en-US", { month: "short", year: "numeric" }),
    revenue: parseFloat(item.revenue || 0),
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Revenue Trend (Last 6 Months)</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => `$${value}`} />
            <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
```

## 📄 components\admin\signin-form.tsx
```tsx
// components/auth/signin-form.tsx
"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Icons } from "@/components/ui/icons";

export function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";
  const error = searchParams.get("error");

  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [formError, setFormError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setFormError("");

    try {
      const result = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (result?.error) {
        setFormError("Invalid email or password");
      } else {
        router.push(callbackUrl);
        router.refresh();
      }
    } catch (error) {
      setFormError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      await signIn("google", { callbackUrl });
    } catch (error) {
      setFormError("Failed to sign in with Google");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid gap-6">
      <form onSubmit={handleSubmit}>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              placeholder="name@example.com"
              type="email"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect="off"
              disabled={isLoading}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          <div className="grid gap-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Link
                href="/auth/forgot-password"
                className="text-sm text-muted-foreground hover:text-primary"
              >
                Forgot password?
              </Link>
            </div>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              disabled={isLoading}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>
          {(error || formError) && (
            <div className="rounded-md bg-destructive/15 p-3">
              <p className="text-sm text-destructive">
                {error === "CredentialsSignin" ? "Invalid email or password" : formError || error}
              </p>
            </div>
          )}
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />}
            Sign In
          </Button>
        </div>
      </form>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
        </div>
      </div>
      <Button variant="outline" type="button" disabled={isLoading} onClick={handleGoogleSignIn}>
        {isLoading ? (
          <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Icons.google className="mr-2 h-4 w-4" />
        )}
        Google
      </Button>
      <div className="text-center text-sm">
        Don&apos;t have an account?{" "}
        <Link href="/auth/signup" className="underline underline-offset-4 hover:text-primary">
          Sign up
        </Link>
      </div>
    </div>
  );
}
```

## 📄 components\admin\TopCoursesTable.tsx
```tsx
// components/admin/TopCoursesTable.tsx
"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import { Badge } from "lucide-react";

async function getTopCourses() {
  return prisma.course.findMany({
    take: 5,
    orderBy: { enrollments: { _count: "desc" } },
    include: { _count: { select: { enrollments: true } } },
  });
}

export async function TopCoursesTable() {
  const courses = await getTopCourses();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Performing Courses</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {courses.map((course: any) => (
            <div key={course.id} className="flex items-center justify-between">
              <div>
                <p className="font-medium">{course.title}</p>
                <p className="text-sm text-muted-foreground">{course.category}</p>
              </div>
              <Badge>{course._count.enrollments} enrollments</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
```

## 📄 components\admin\UsersTable.tsx
```tsx
// components/admin/UsersTable.tsx
"use client";

import { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
  MoreHorizontal,
  User,
  GraduationCap,
  Shield,
  CheckCircle,
  XCircle,
  Mail,
  Calendar,
  Search,
  Loader2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface User {
  id: string;
  name: string;
  email: string;
  role: "STUDENT" | "INSTRUCTOR" | "ADMIN";
  image?: string;
  createdAt: string;
  isActive: boolean;
  _count: {
    courses: number;
    enrollments: number;
  };
}

export default function UsersTable() {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    filterUsers();
  }, [users, searchQuery, roleFilter]);

  const fetchUsers = async () => {
    try {
      const response = await fetch("/api/admin/users");
      if (response.ok) {
        const data = await response.json();
        setUsers(data.users || []);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filterUsers = () => {
    let filtered = [...users];

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (user) =>
          (user.name && user.name.toLowerCase().includes(query)) ||
          user.email.toLowerCase().includes(query),
      );
    }

    if (roleFilter !== "all") {
      filtered = filtered.filter((user) => user.role === roleFilter);
    }

    setFilteredUsers(filtered);
  };

  const handleRoleChange = async (userId: string, newRole: string) => {
    try {
      const response = await fetch("/api/admin/users/role", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, role: newRole }),
      });

      if (response.ok) {
        setUsers((prev) =>
          prev.map((user) =>
            user.id === userId ? { ...user, role: newRole as any } : user,
          ),
        );
      }
    } catch (error) {
      console.error("Error changing role:", error);
    }
  };

  const handleStatusChange = async (userId: string, active: boolean) => {
    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: active }),
      });

      if (response.ok) {
        setUsers((prev) =>
          prev.map((user) =>
            user.id === userId ? { ...user, isActive: active } : user,
          ),
        );
      }
    } catch (error) {
      console.error("Error changing status:", error);
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading users...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-0 shadow-xl">
      <CardHeader className="pb-4">
        <CardTitle className="text-2xl">Users ({filteredUsers.length})</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-10"
            />
          </div>

          <div className="w-full sm:w-48">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="w-full h-10 px-3 py-2 border rounded-md bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Roles</option>
              <option value="ADMIN">Admin</option>
              <option value="INSTRUCTOR">Instructor</option>
              <option value="STUDENT">Student</option>
            </select>
          </div>
        </div>

        {/* Table or empty state */}
        {filteredUsers.length === 0 ? (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            No users found matching your filters.
          </div>
        ) : (
          <div className="rounded-md border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50 dark:bg-gray-800">
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead>Activity</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={user.image} />
                          <AvatarFallback>{user.name?.charAt(0) || "U"}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{user.name || "Unnamed"}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={
                          user.role === "ADMIN"
                            ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
                            : user.role === "INSTRUCTOR"
                            ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                            : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                        }
                      >
                        <span className="flex items-center gap-1">
                          {user.role === "ADMIN" ? (
                            <Shield className="h-4 w-4" />
                          ) : user.role === "INSTRUCTOR" ? (
                            <GraduationCap className="h-4 w-4" />
                          ) : (
                            <User className="h-4 w-4" />
                          )}
                          {user.role.charAt(0) + user.role.slice(1).toLowerCase()}
                        </span>
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={user.isActive ? "default" : "destructive"}>
                        <span className="flex items-center gap-1">
                          {user.isActive ? (
                            <CheckCircle className="h-3 w-3" />
                          ) : (
                            <XCircle className="h-3 w-3" />
                          )}
                          {user.isActive ? "Active" : "Inactive"}
                        </span>
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-gray-500 dark:text-gray-400" />
                        {new Date(user.createdAt).toLocaleDateString()}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <span className="font-medium">{user._count.courses}</span> created
                        <span className="mx-1">•</span>
                        <span className="font-medium">{user._count.enrollments}</span> enrolled
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>

                          <DropdownMenuItem>
                            <Mail className="mr-2 h-4 w-4" />
                            Send Email
                          </DropdownMenuItem>

                          <DropdownMenuSeparator />

                          <DropdownMenuLabel>Change Role</DropdownMenuLabel>
                          {user.role !== "STUDENT" && (
                            <DropdownMenuItem onClick={() => handleRoleChange(user.id, "STUDENT")}>
                              <User className="mr-2 h-4 w-4" />
                              Make Student
                            </DropdownMenuItem>
                          )}
                          {user.role !== "INSTRUCTOR" && (
                            <DropdownMenuItem onClick={() => handleRoleChange(user.id, "INSTRUCTOR")}>
                              <GraduationCap className="mr-2 h-4 w-4" />
                              Make Instructor
                            </DropdownMenuItem>
                          )}
                          {user.role !== "ADMIN" && (
                            <DropdownMenuItem onClick={() => handleRoleChange(user.id, "ADMIN")}>
                              <Shield className="mr-2 h-4 w-4" />
                              Make Admin
                            </DropdownMenuItem>
                          )}

                          <DropdownMenuSeparator />

                          <DropdownMenuLabel>Status</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => handleStatusChange(user.id, !user.isActive)}>
                            {user.isActive ? (
                              <>
                                <XCircle className="mr-2 h-4 w-4" />
                                Deactivate
                              </>
                            ) : (
                              <>
                                <CheckCircle className="mr-2 h-4 w-4" />
                                Activate
                              </>
                            )}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
```

## 📄 components\auth\ForgotPasswordForm.tsx
```tsx
// components/auth/ForgotPasswordForm.tsx
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { useAppDispatch } from "@/hooks/useAppSelector";
import { showSuccess, showError } from "@/features/ui/uiSlice";

const formSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

type FormValues = z.infer<typeof formSchema>;

export default function ForgotPasswordForm() {
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setError("");
    setIsSuccess(false);

    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send reset link");
      }

      setIsSuccess(true);
      dispatch(showSuccess("Reset link sent! Check your email."));
    } catch (err: any) {
      const errorMsg = err.message || "Something went wrong";
      setError(errorMsg);
      dispatch(showError(errorMsg));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="border-0 shadow-lg">
      <CardContent className="pt-6">
        {isSuccess ? (
          <Alert className="mb-6 border-green-200 bg-green-50">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <AlertDescription className="text-green-800">
              Reset link sent! Please check your email (including spam folder).
            </AlertDescription>
          </Alert>
        ) : (
          <>
            {error && (
              <Alert variant="destructive" className="mb-6">
                <AlertCircle className="h-5 w-5" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="name@example.com"
                          type="email"
                          {...field}
                          disabled={isLoading}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending Reset Link...
                    </>
                  ) : (
                    "Send Reset Link"
                  )}
                </Button>
              </form>
            </Form>
          </>
        )}
      </CardContent>
    </Card>
  );
}
```

## 📄 components\auth\LoginForm.tsx
```tsx
// components/auth/LoginForm.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Loader2 } from "lucide-react";
import Link from "next/link";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";

const formSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

type FormValues = z.infer<typeof formSchema>;

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";
  const errorType = searchParams.get("error");

  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  // Handle NextAuth error from URL
  useEffect(() => {
    if (errorType) {
      let msg = "An error occurred during sign in";
      switch (errorType) {
        case "CredentialsSignin":
          msg = "Invalid email or password";
          break;
        case "OAuthSignin":
          msg = "Error signing in with provider";
          break;
        default:
          msg = errorType.replace(/([A-Z])/g, " $1") + " error";
      }
      setError(msg);
    }
  }, [errorType]);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setError(null);
    setIsLoading(true);

    try {
      const result = await signIn("credentials", {
        email: values.email,
        password: values.password,
        callbackUrl,
        redirect: false,
      });

      if (result?.error) {
        setError(result.error);
        return;
      }

      // Refresh session to get latest role
      router.refresh();

      // Role-based redirect after successful login
      // Note: session may not be immediately updated, so we use a fallback
      const role = (await getServerSession(authOptions))?.user?.role;

      if (role === "STUDENT") {
        router.push("/student");
      } else if (role === "INSTRUCTOR") {
        router.push("/instructor");
      } else if (role === "ADMIN") {
        router.push("/admin");
      } else {
        router.push("/dashboard");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleGoogleSignIn() {
    setGoogleLoading(true);
    setError(null);

    try {
      const result = await signIn("google", {
        callbackUrl,
        redirect: false,
      });

      if (result?.error) {
        setError(result.error);
        return;
      }

      router.refresh();

      // Same role-based redirect logic
      const role = (await getServerSession(authOptions))?.user?.role;

      if (role === "STUDENT") {
        router.push("/student");
      } else if (role === "INSTRUCTOR") {
        router.push("/instructor");
      } else if (role === "ADMIN") {
        router.push("/admin");
      } else {
        router.push("/dashboard");
      }
    } catch (error) {
      console.error("Google sign in error:", error);
      setError("Failed to sign in with Google");
    } finally {
      setGoogleLoading(false);
    }
  }

  return (
    <Card className="border-0 shadow-xl bg-white dark:bg-gray-800">
      <CardContent className="py-8 px-6">
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700 dark:text-gray-300">Email</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="name@example.com"
                      type="email"
                      autoComplete="email"
                      disabled={isLoading || googleLoading}
                      className="h-12"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <div className="flex items-center justify-between">
                    <FormLabel className="text-gray-700 dark:text-gray-300">Password</FormLabel>
                    <Link
                      href="/forgot-password"
                      className="text-sm text-primary hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <FormControl>
                    <Input
                      type="password"
                      autoComplete="current-password"
                      disabled={isLoading || googleLoading}
                      className="h-12"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full h-12 text-base"
              disabled={isLoading || googleLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>
        </Form>

        {/* Divider + Google Button */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-gray-300 dark:border-gray-600" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white dark:bg-gray-800 px-2 text-gray-500 dark:text-gray-400">
              Or continue with
            </span>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full h-12 text-base flex items-center justify-center gap-2"
          onClick={handleGoogleSignIn}
          disabled={isLoading || googleLoading}
        >
          {googleLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.51h5.84c-.25 1.31-.98 2.42-2.07 3.16v2.63h3.35c1.96-1.81 3.09-4.46 3.09-7.99z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.35-2.63c-.98.66-2.23 1.06-3.93 1.06-3.02 0-5.58-2.04-6.49-4.78H.96v2.67C2.75 20.98 6.62 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.51 14.22c-.23-.66-.36-1.36-.36-2.22s.13-1.56.36-2.22V7.33H.96C.35 8.85 0 10.39 0 12s.35 3.15.96 4.67l4.55-2.45z"
              />
              <path
                fill="#EA4335"
                d="M12 4.98c1.64 0 3.11.56 4.27 1.66l3.19-3.19C17.46 1.01 14.97 0 12 0 6.62 0 2.75 2.02.96 4.67l4.55 2.45C6.42 5.02 8.98 3 12 3z"
              />
            </svg>
          )}
          Continue with Google
        </Button>

        <div className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          Don't have an account?{" "}
          <Link href="/register" className="font-medium text-primary hover:underline">
            Sign up
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
```

## 📄 components\auth\RegisterForm.tsx
```tsx
// // components/auth/RegisterForm.tsx
// "use client";

// import { useState } from "react";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import * as z from "zod";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent } from "@/components/ui/card";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import { Alert, AlertDescription } from "@/components/ui/alert";
// import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";
// import { useAppDispatch } from "@/hooks/useAppSelector";
// import { showSuccess, showError } from "@/features/ui/uiSlice";
// import Link from "next/link";

// const formSchema = z.object({
//   name: z.string().min(2, "Name must be at least 2 characters"),
//   email: z.string().email("Please enter a valid email address"),
//   password: z.string().min(6, "Password must be at least 6 characters"),
// });

// type FormValues = z.infer<typeof formSchema>;

// export default function RegisterForm() {
//   const dispatch = useAppDispatch();
//   const [isLoading, setIsLoading] = useState(false);
//   const [isSuccess, setIsSuccess] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const form = useForm<FormValues>({
//     resolver: zodResolver(formSchema),
//     defaultValues: {
//       name: "",
//       email: "",
//       password: "",
//     },
//   });

//   async function onSubmit(values: FormValues) {
//     setIsLoading(true);
//     setError(null);
//     setIsSuccess(false);

//     try {
//       const response = await fetch("/api/auth/register", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(values),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.error || "Registration failed");
//       }

//       setIsSuccess(true);
//       dispatch(showSuccess("Registration successful! Check your email to verify."));
//     } catch (err: any) {
//       const errorMsg = err.message || "Something went wrong";
//       setError(errorMsg);
//       dispatch(showError(errorMsg));
//     } finally {
//       setIsLoading(false);
//     }
//   }

//   return (
//     <Card className="border-0 shadow-xl bg-white dark:bg-gray-800">
//       <CardContent className="pt-8">
//         {isSuccess ? (
//           <Alert className="mb-6 border-green-200 bg-green-50 dark:bg-green-950 dark:border-green-800">
//             <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
//             <AlertDescription className="text-green-800 dark:text-green-300">
//               Registration successful! Please check your email to verify your account.
//             </AlertDescription>
//           </Alert>
//         ) : (
//           <>
//             {error && (
//               <Alert variant="destructive" className="mb-6">
//                 <AlertCircle className="h-5 w-5" />
//                 <AlertDescription>{error}</AlertDescription>
//               </Alert>
//             )}

//             <Form {...form}>
//               <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
//                 <FormField
//                   control={form.control}
//                   name="name"
//                   render={({ field }) => (
//                     <FormItem>
//                       <FormLabel className="text-gray-700 dark:text-gray-300">Full Name</FormLabel>
//                       <FormControl>
//                         <Input
//                           placeholder="John Doe"
//                           disabled={isLoading}
//                           className="h-12"
//                           {...field}
//                         />
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 />

//                 <FormField
//                   control={form.control}
//                   name="email"
//                   render={({ field }) => (
//                     <FormItem>
//                       <FormLabel className="text-gray-700 dark:text-gray-300">Email</FormLabel>
//                       <FormControl>
//                         <Input
//                           placeholder="name@example.com"
//                           type="email"
//                           autoComplete="email"
//                           disabled={isLoading}
//                           className="h-12"
//                           {...field}
//                         />
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 />

//                 <FormField
//                   control={form.control}
//                   name="password"
//                   render={({ field }) => (
//                     <FormItem>
//                       <FormLabel className="text-gray-700 dark:text-gray-300">Password</FormLabel>
//                       <FormControl>
//                         <Input
//                           placeholder="••••••••"
//                           type="password"
//                           autoComplete="new-password"
//                           disabled={isLoading}
//                           className="h-12"
//                           {...field}
//                         />
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 />

//                 <Button
//                   type="submit"
//                   className="w-full h-12 text-base"
//                   disabled={isLoading}
//                 >
//                   {isLoading ? (
//                     <>
//                       <Loader2 className="mr-2 h-5 w-5 animate-spin" />
//                       Creating account...
//                     </>
//                   ) : (
//                     "Create account"
//                   )}
//                 </Button>
//               </form>
//             </Form>
//           </>
//         )}

//         <div className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
//           Already have an account?{" "}
//           <Link href="/login" className="font-medium text-primary hover:underline">
//             Sign in
//           </Link>
//         </div>
//       </CardContent>
//     </Card>
//   );
// }

// components/auth/RegisterForm.tsx
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { useAppDispatch } from "@/hooks/useAppSelector";
import { showSuccess, showError } from "@/features/ui/uiSlice";
import Link from "next/link";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type FormValues = z.infer<typeof formSchema>;

export default function RegisterForm() {
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setError(null);
    setIsSuccess(false);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Registration failed");
      }

      setIsSuccess(true);
      dispatch(showSuccess("Registration successful! Check your email to verify."));
    } catch (err: any) {
      const errorMsg = err.message || "Something went wrong";
      setError(errorMsg);
      dispatch(showError(errorMsg));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="border-0 shadow-xl bg-white dark:bg-slate-800">
      <CardContent className="py-8 px-6">
        {isSuccess ? (
          <Alert className="mb-6 border-green-200 bg-green-50 dark:bg-green-950 dark:border-green-800">
            <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
            <AlertDescription className="text-green-800 dark:text-green-300">
              Registration successful! Please check your email to verify your account.
            </AlertDescription>
          </Alert>
        ) : (
          <>
            {error && (
              <Alert variant="destructive" className="mb-6">
                <AlertCircle className="h-5 w-5" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 dark:text-gray-300">Full Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="John Doe"
                          disabled={isLoading}
                          className="h-12"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 dark:text-gray-300">Email</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="name@example.com"
                          type="email"
                          autoComplete="email"
                          disabled={isLoading}
                          className="h-12"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-gray-700 dark:text-gray-300">Password</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="••••••••"
                          type="password"
                          autoComplete="new-password"
                          disabled={isLoading}
                          className="h-12"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full h-12 text-base"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    "Create account"
                  )}
                </Button>
              </form>
            </Form>
          </>
        )}

        <div className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
```

## 📄 components\auth\ResetPasswordForm.tsx
```tsx
// app/components/auth/ResetPassword.tsx
"use client";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, AlertCircle } from "lucide-react";

const formSchema = z
  .object({
    password: z.string().min(6),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export default function ResetPasswordPage() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");
  const [isValidToken, setIsValidToken] = useState(false);

  useEffect(() => {
    if (token) {
      // Validate token (optional: call API to check)
      setIsValidToken(true);
    } else {
      setError("Invalid reset link");
    }
  }, [token]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password: values.password }),
      });

      if (!response.ok) {
        throw new Error("Failed to reset password");
      }

      setIsSuccess(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  if (!isValidToken) return <div>Invalid token</div>;

  return (
    <div className="flex min-h-screen items-center justify-center">
      <Card className="w-100">
        <CardHeader>
          <CardTitle>Reset Password</CardTitle>
          <CardDescription>Set your new password</CardDescription>
        </CardHeader>
        <CardContent>
          {isSuccess ? (
            <Alert>
              <CheckCircle className="h-4 w-4" />
              <AlertDescription>
                Password reset successful. <a href="/login">Login</a>
              </AlertDescription>
            </Alert>
          ) : (
            <>
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>New Password</FormLabel>
                        <FormControl>
                          <Input type="password" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Confirm Password</FormLabel>
                        <FormControl>
                          <Input type="password" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? "Resetting..." : "Reset Password"}
                  </Button>
                </form>
              </Form>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
```

## 📄 components\auth\RoleGuard.tsx
```tsx
// components/auth/RoleGuard.tsx
"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  allowedRoles: ("ADMIN" | "INSTRUCTOR" | "STUDENT")[];
}

export default function RoleGuard({ children, allowedRoles }: Props) {
  const { data: session, status } = useSession();
  const router = useRouter();

  if (status === "loading") {
    return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
  }

  if (!session || !allowedRoles.includes(session.user.role as any)) {
    router.push("/login");
    return null;
  }

  return <>{children}</>;
}
```

## 📄 components\chat\ChatRoom.tsx
```tsx
// components/chat/ChatRoom.tsx
"use client";

import { useEffect, useState, useRef } from "react";
import { useSession } from "next-auth/react";
import Pusher from "pusher-js";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Message {
  id: string;
  userId: string;
  name: string;
  text: string;
  timestamp: Date;
}

interface Member {
  id: string;
  info: {
    name: string;
    image?: string;
  };
}

export default function ChatRoom({ courseId }: { courseId: string }) {
  const { data: session } = useSession();
  const [messages, setMessages] = useState<Message[]>([]);
  const [message, setMessage] = useState("");
  const [members, setMembers] = useState<Member[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!session?.user?.id) return;

    const pusher = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY!, {
      cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
      forceTLS: true, // Modern TLS enforcement
      authEndpoint: "/api/pusher/auth",
      // No auth headers needed — server uses cookies/session
    });

    const channelName = `presence-course-${courseId}`;
    const channel = pusher.subscribe(channelName);

    // Presence events
    channel.bind("pusher:subscription_succeeded", (data: any) => {
      setMembers(Object.values(data.members) as Member[]);
    });

    channel.bind("pusher:member_added", (member: Member) => {
      setMembers((prev) => [...prev, member]);
    });

    channel.bind("pusher:member_removed", (member: Member) => {
      setMembers((prev) => prev.filter((m) => m.id !== member.id));
    });

    // New message
    channel.bind("new-message", (data: Message) => {
      setMessages((prev) => [...prev, data]);
      scrollToBottom();
    });

    // Typing indicator
    channel.bind("typing", (data: { userId: string }) => {
      if (data.userId !== session.user.id) {
        setIsTyping(true);
        setTimeout(() => setIsTyping(false), 2000);
      }
    });

    return () => {
      channel.unbind_all();
      pusher.unsubscribe(channelName);
      pusher.disconnect();
    };
  }, [session, courseId]);

  const sendMessage = async () => {
    if (!message.trim() || !session?.user?.id) return;

    const newMessage: Message = {
      id: crypto.randomUUID(),
      userId: session.user.id,
      name: session.user.name || session.user.email?.split("@")[0] || "Anonymous",
      text: message,
      timestamp: new Date(),
    };

    // Trigger client event (Pusher client-to-client)
    const channel = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY!, {
      cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
    }).subscribe(`presence-course-${courseId}`);

    channel.trigger("client-new-message", newMessage);

    setMessages((prev) => [...prev, newMessage]);
    setMessage("");
    scrollToBottom();
  };

  const handleTyping = () => {
    const channel = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY!, {
      cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
    }).subscribe(`presence-course-${courseId}`);

    channel.trigger("client-typing", { userId: session?.user.id });
  };

  const scrollToBottom = () => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  if (!session?.user) {
    return <div className="text-center p-8 text-muted-foreground">Please login to join the chat</div>;
  }

  return (
    <div className="flex flex-col h-[500px] border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-4">
        <h3 className="font-semibold">Course Chat Room</h3>
        <p className="text-sm opacity-90">
          {members.length} online • {session.user.name || "You"}
        </p>
      </div>

      {/* Online Users */}
      <div className="p-3 bg-muted/50 border-b flex gap-2 flex-wrap">
        {members.map((member) => (
          <div key={member.id} className="flex items-center gap-2 bg-background px-3 py-1 rounded-full">
            <Avatar className="h-6 w-6">
              <AvatarImage src={member.info.image} />
              <AvatarFallback>{member.info.name[0]}</AvatarFallback>
            </Avatar>
            <span className="text-xs font-medium">{member.info.name}</span>
          </div>
        ))}
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 mb-4 ${
              msg.userId === session.user.id ? "justify-end" : "justify-start"
            }`}
          >
            <Avatar className="h-8 w-8">
              <AvatarImage src={msg.userId === session.user.id ? session.user.image ?? undefined : undefined} />
              <AvatarFallback>{msg.name[0]}</AvatarFallback>
            </Avatar>
            <div
              className={`max-w-[70%] rounded-lg p-3 ${
                msg.userId === session.user.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted"
              }`}
            >
              <p className="text-sm font-medium">{msg.name}</p>
              <p>{msg.text}</p>
              <p className="text-xs opacity-70 mt-1">
                {new Date(msg.timestamp).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="text-sm text-muted-foreground italic">Someone is typing...</div>
        )}

        <div ref={scrollRef} />
      </ScrollArea>

      {/* Input */}
      <div className="border-t p-4">
        <div className="flex gap-2">
          <Input
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              handleTyping();
            }}
            placeholder="Type a message..."
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <Button onClick={sendMessage}>
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
```

## 📄 components\common\Footer.tsx
```tsx
// components/common/Footer.tsx
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">LearnHub LMS</h3>
            <p className="text-gray-400">
              Empowering learners worldwide with high-quality courses.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/courses" className="hover:text-white transition-colors">
                  All Courses
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/help" className="hover:text-white transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              <Link href="https://twitter.com" className="hover:text-blue-400 transition-colors">
                Twitter
              </Link>
              <Link href="https://linkedin.com" className="hover:text-blue-600 transition-colors">
                LinkedIn
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
          © {new Date().getFullYear()} LearnHub LMS. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
```

## 📄 components\common\Header.tsx
```tsx
// components/common/Header.tsx
import { cn } from "@/lib/utils";

interface HeaderProps {
  title: string;
  description?: string;
  className?: string;
}

export default function Header({ title, description, className }: HeaderProps) {
  return (
    <div className={cn("text-center mb-12", className)}>
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
        {title}
      </h1>
      {description && (
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          {description}
        </p>
      )}
    </div>
  );
}
```

## 📄 components\common\HeroSection.tsx
```tsx
// components/common/HeroSection.tsx
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-20 md:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30 dark:opacity-20 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-400 dark:bg-blue-600 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-400 dark:bg-purple-600 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
            Master New Skills with Expert-Led Courses
          </h1>

          <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-10 max-w-3xl mx-auto">
            Join thousands of learners on LearnHub LMS — interactive courses, certificates, AI tutor, and more.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="text-lg px-8">
              <Link href="/courses">
                Browse Courses
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>

            <Button size="lg" variant="outline" className="text-lg px-8 border-2">
              <Link href="/register">Get Started Free</Link>
            </Button>
          </div>

          {/* Trust signals */}
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <span className="text-green-600 dark:text-green-400 font-bold">4.9/5</span> from 2,500+ reviews
            </div>
            <div>10,000+ students enrolled</div>
            <div>100+ expert instructors</div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

## 📄 components\common\Navbar.tsx
```tsx
// components/common/Navbar.tsx
"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  Moon,
  Sun,
  Menu,
  LogIn,
  UserPlus,
  LogOut,
  LayoutDashboard,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useSession, signOut } from "next-auth/react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import NotificationBell from "@/components/notifications/NotificationBell";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  // Get user initials
  const getInitials = (name?: string | null) => {
    if (!name) return "UN";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <nav className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-primary flex items-center gap-2">
          <img src="/logo.png" alt="Logo" className="h-8 w-8" />
          LearnHub LMS
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            href="/courses"
            className="text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
          >
            Courses
          </Link>
          <Link
            href="/about"
            className="text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
          >
            Contact
          </Link>

          {/* Theme Toggle */}
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>

          {/* Notification Bell */}
          <NotificationBell />

          {/* Auth Section */}
          {session ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="relative h-10 w-10 rounded-full bg-primary/10 hover:bg-primary/20 border-2 border-primary/20"
                >
                  <span className="font-bold text-lg">{getInitials(session.user?.name)}</span>
                  <ChevronDown className="h-4 w-4 ml-1 absolute right-2 top-1/2 -translate-y-1/2 opacity-70" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <div className="flex items-center gap-3 p-3 pb-2 border-b">
                  <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="font-bold text-lg text-primary">
                      {getInitials(session.user?.name)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm truncate">
                      {session.user?.name || session.user?.email}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">{session.user?.email}</p>
                  </div>
                </div>
                <DropdownMenuItem asChild>
                  <Link
                    href={
                      session?.user?.role === "ADMIN"
                        ? "/admin"
                        : session?.user?.role === "INSTRUCTOR"
                        ? "/instructor"
                        : "/student"
                    }
                    className="flex items-center gap-2 w-full"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="flex items-center gap-2 text-destructive hover:text-destructive focus:text-destructive"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex gap-3">
              <Button variant="outline" asChild>
                <Link href="/login">
                  <LogIn className="mr-2 h-4 w-4" />
                  Login
                </Link>
              </Button>
              <Button asChild>
                <Link href="/register">
                  <UserPlus className="mr-2 h-4 w-4" />
                  Sign Up
                </Link>
              </Button>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <div className="flex flex-col gap-6 mt-8">
              <Link href="/courses" className="text-lg" onClick={() => setOpen(false)}>
                Courses
              </Link>
              <Link href="/about" className="text-lg" onClick={() => setOpen(false)}>
                About
              </Link>
              <Link href="/contact" className="text-lg" onClick={() => setOpen(false)}>
                Contact
              </Link>

              {/* Theme Toggle (Mobile) */}
              <Button variant="ghost" size="icon" onClick={toggleTheme} className="self-start">
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>

              {/* Notification Bell (Mobile) */}
              <NotificationBell />

              {/* Auth Section (Mobile) */}
              {session ? (
                <div className="flex flex-col gap-4 pt-4 border-t">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-muted">
                    <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center">
                      <span className="font-bold text-xl text-primary-foreground">
                        {getInitials(session.user?.name)}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-lg">
                        {session.user?.name || session.user?.email}
                      </p>
                      <p className="text-sm text-muted-foreground">{session.user?.email}</p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setOpen(false);
                      signOut({ callbackUrl: "/" });
                    }}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </Button>
                  <Button
                    asChild
                    className="bg-primary hover:bg-primary/90"
                    onClick={() => setOpen(false)}
                  >
                    <Link
                      href={
                        session?.user?.role === "ADMIN"
                          ? "/admin"
                          : session?.user?.role === "INSTRUCTOR"
                          ? "/instructor"
                          : "/student"
                      }
                    >
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      Go to Dashboard
                    </Link>
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col gap-4 pt-4 border-t">
                  <Button variant="outline" asChild onClick={() => setOpen(false)}>
                    <Link href="/login">
                      <LogIn className="mr-2 h-4 w-4" />
                      Login
                    </Link>
                  </Button>
                  <Button asChild onClick={() => setOpen(false)}>
                    <Link href="/register">
                      <UserPlus className="mr-2 h-4 w-4" />
                      Sign Up
                    </Link>
                  </Button>
                </div>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
```

## 📄 components\common\RoleGuard.tsx
```tsx

```

## 📄 components\courses\advanced-search.tsx
```tsx
// components/courses/advanced-search.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";

interface CategoryItem {
  category: string;
  count: number;
}

interface AdvancedSearchProps {
  categories: CategoryItem[];
}

const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"];
const durations = ["Any Duration", "< 1 hour", "1-5 hours", "5-10 hours", "10+ hours"];

export default function AdvancedSearch({
  categories,
}: {
  categories: { category: string; count: number }[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "");
  const [selectedLevel, setSelectedLevel] = useState(searchParams.get("level") || "");
  const [selectedDuration, setSelectedDuration] = useState(searchParams.get("duration") || "");
  const [priceRange, setPriceRange] = useState<number[]>([
    parseInt(searchParams.get("minPrice") || "0"),
    parseInt(searchParams.get("maxPrice") || "1000"),
  ]);
  const [filters, setFilters] = useState<string[]>([]);

  // Sync price range from URL on mount
  useEffect(() => {
    const min = searchParams.get("minPrice");
    const max = searchParams.get("maxPrice");
    if (min || max) {
      setPriceRange([parseInt(min || "0"), parseInt(max || "1000")]);
    }
  }, [searchParams]);

  // Update active filter badges whenever filters change
  useEffect(() => {
    const newFilters: string[] = [];
    if (searchQuery) newFilters.push(`Search: ${searchQuery}`);
    if (selectedCategory) newFilters.push(`Category: ${selectedCategory}`);
    if (selectedLevel && selectedLevel !== "All Levels") newFilters.push(`Level: ${selectedLevel}`);
    if (selectedDuration && selectedDuration !== "Any Duration")
      newFilters.push(`Duration: ${selectedDuration}`);
    if (priceRange[0] > 0 || priceRange[1] < 1000) {
      newFilters.push(`Price: $${priceRange[0]} - $${priceRange[1]}`);
    }
    setFilters(newFilters);
  }, [searchQuery, selectedCategory, selectedLevel, selectedDuration, priceRange]);

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (searchQuery.trim()) params.set("search", searchQuery.trim());
    if (selectedCategory) params.set("category", selectedCategory);
    if (selectedLevel && selectedLevel !== "All Levels") params.set("level", selectedLevel);
    if (selectedDuration && selectedDuration !== "Any Duration")
      params.set("duration", selectedDuration);
    if (priceRange[0] > 0) params.set("minPrice", priceRange[0].toString());
    if (priceRange[1] < 1000) params.set("maxPrice", priceRange[1].toString());

    router.push(`/courses?${params.toString()}`);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setSelectedLevel("");
    setSelectedDuration("");
    setPriceRange([0, 1000]);
    setFilters([]);
    router.push("/courses");
  };

  const removeFilter = (filterToRemove: string) => {
    const [type, value] = filterToRemove.split(": ");

    switch (type) {
      case "Search":
        setSearchQuery("");
        break;
      case "Category":
        setSelectedCategory("");
        break;
      case "Level":
        setSelectedLevel("");
        break;
      case "Duration":
        setSelectedDuration("");
        break;
      case "Price":
        setPriceRange([0, 1000]);
        break;
    }

    // Trigger search to update URL
    handleSearch();
  };

  return (
    <div className="space-y-6">
      {/* Search Bar + Filter Button */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Input
            placeholder="Search courses by title, instructor, or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 pr-4 py-6 text-lg"
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
        </div>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="lg">
              <Filter className="mr-2 h-5 w-5" />
              Filters
              {filters.length > 0 && (
                <Badge variant="secondary" className="ml-2 px-2">
                  {filters.length}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-96 p-6" align="end">
            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium block mb-2">Category</label>
                {/* Category Filter */}
                <Select defaultValue="all">
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories
                      .filter(
                        (cat) => typeof cat.category === "string" && cat.category.trim() !== "",
                      )
                      .map((cat) => (
                        <SelectItem key={cat.category} value={cat.category}>
                          {cat.category} ({cat.count})
                        </SelectItem>
                      ))}
                    {categories.filter(
                      (cat) => typeof cat.category === "string" && cat.category.trim() !== "",
                    ).length === 0 && (
                      <div className="px-4 py-2 text-sm text-muted-foreground">
                        No categories available
                      </div>
                    )}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium block mb-2">Level</label>
                <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Levels" />
                  </SelectTrigger>
                  <SelectContent>
                    {levels.map((level) => (
                      <SelectItem key={level} value={level === "All Levels" ? "" : level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium block mb-2">Duration</label>
                <Select value={selectedDuration} onValueChange={setSelectedDuration}>
                  <SelectTrigger>
                    <SelectValue placeholder="Any Duration" />
                  </SelectTrigger>
                  <SelectContent>
                    {durations.map((duration) => (
                      <SelectItem
                        key={duration}
                        value={duration === "Any Duration" ? "" : duration}
                      >
                        {duration}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium block mb-3">
                  Price Range: ${priceRange[0]} - ${priceRange[1]}
                </label>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  min={0}
                  max={1000}
                  step={10}
                  className="mb-4"
                />
              </div>

              <Button onClick={handleSearch} className="w-full" size="lg">
                Apply Filters
              </Button>
            </div>
          </PopoverContent>
        </Popover>

        <Button onClick={handleSearch} size="lg">
          <Search className="mr-2 h-5 w-5" />
          Search
        </Button>
      </div>

      {/* Active Filters */}
      {filters.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 py-4 border-t pt-6">
          <span className="text-sm font-medium text-gray-600">Active filters:</span>
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <Badge
                key={filter}
                variant="secondary"
                className="px-3 py-1.5 text-sm flex items-center gap-2"
              >
                {filter}
                <button
                  onClick={() => removeFilter(filter)}
                  className="hover:text-red-600 transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </Badge>
            ))}
          </div>
          <Button variant="ghost" size="sm" onClick={clearFilters} className="text-red-600">
            Clear all
          </Button>
        </div>
      )}
    </div>
  );
}
```

## 📄 components\courses\BuyCourseButton.tsx
```tsx
// // components/courses/BuyCourseButton.tsx - For Live course purchase button
// "use client";

// import { Button } from "@/components/ui/button";
// import { useRouter } from "next/navigation";

// interface BuyCourseButtonProps {
//   courseId: string;
//   price: number;
// }

// export default function BuyCourseButton({
//   courseId,
//   price,
// }: BuyCourseButtonProps) {
//   const router = useRouter();

//     // Handle Live checkout process
//     const handleCheckout = async () => {
//       try {
//         const res = await fetch("/api/stripe/checkout", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ courseId }),
//         });

//         const data = await res.json();

//         if (!res.ok) {
//           console.error("Stripe API error:", data);
//           alert(`Checkout failed: ${data.error || "Unknown error"}`);
//           return;
//         }

//         if (data.url) {
//           window.location.href = data.url;
//         } else {
//           console.error("No URL returned:", data);
//           alert("No checkout URL received");
//         }
//       } catch (error) {
//         console.error("Checkout error:", error);
//         alert("Network error. Check console.");
//       }
//     };

//   if (price === 0) {
//     return null; // Free courses handled elsewhere
//   }

//   return (
//     <Button size="lg" className="w-full" onClick={handleCheckout}>
//       Buy Now & Enroll - ${price.toFixed(2)}
//     </Button>
//   );
// }

// components/courses/BuyCourseButton.tsx - For Test enrollment handling
"use client";

import { Button } from "@/components/ui/button";

interface BuyCourseButtonProps {
  courseId: string;
  price: number;
}

export default function BuyCourseButton({ courseId, price }: BuyCourseButtonProps) {
  const handleEnroll = async () => {
    try {
      const res = await fetch("/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Enrollment failed");
        return;
      }

      alert("Enrolled successfully!");
      window.location.href = `/learn/${courseId}`;
    } catch (error) {
      alert("Network error. Try again.");
    }
  };

  if (price === 0) return null;

  return (
    <Button size="lg" className="w-full" onClick={handleEnroll}>
      Enroll Now - ${price.toFixed(2)}
    </Button>
  );
}
```

## 📄 components\courses\course-card.tsx
```tsx
// components/courses/course-card.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Star,
  Users,
  Clock,
  BookOpen,
  Award,
  CheckCircle,
  User,
  ChevronRight,
  Eye,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface CourseCardProps {
  course: {
    id: string;
    title: string;
    description: string;
    thumbnail: string;
    price: number;
    category: string;
    level?: string | null;
    language?: string | null;
    published: boolean;
    featured?: boolean;
    averageRating?: number | null;
    totalRatings?: number | null;
    enrolledStudents?: number | null;
    totalDuration?: number;
    totalLessons?: number;
    instructor?: {
      id: string;
      name: string;
      image?: string | null;
    } | null;
    prerequisites?: string[];
    objectives?: string[];
    createdAt?: Date;
    updatedAt?: Date;
  };
  variant?: "default" | "compact" | "detailed";
  showInstructor?: boolean;
  showProgress?: boolean;
  progress?: number;
  isEnrolled?: boolean;
  isWishlisted?: boolean;
  onWishlistToggle?: () => void;
  className?: string;
  isLoading?: boolean;
}

export default function CourseCard({
  course,
  variant = "default",
  showInstructor = true,
  showProgress = false,
  progress = 0,
  isEnrolled = false,
  isWishlisted = false,
  onWishlistToggle,
  className = "",
  isLoading = false,
}: CourseCardProps) {
  if (isLoading) {
    return <CourseCardSkeleton />;
  }

  // Helper functions (single declaration)
  const formatPrice = (price: number) => (price === 0 ? "Free" : `$${price.toFixed(2)}`);

  const formatDuration = (minutes?: number) => {
    if (!minutes) return "0m";
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const formatRating = (rating?: number | null) => rating?.toFixed(1) || "0.0";

  const formatEnrolledStudents = (count?: number | null) => (count || 0).toLocaleString();

  const getLevelColor = (level?: string | null) => {
    switch (level?.toLowerCase()) {
      case "beginner":
        return "bg-green-100 text-green-800 border-green-200";
      case "intermediate":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "advanced":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getInitials = (name: string) =>
    name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

  const truncateText = (text: string, maxLength: number) =>
    text.length <= maxLength ? text : text.substring(0, maxLength) + "...";

  // Compact Variant
  if (variant === "compact") {
    return (
      <div
        className={`group bg-white dark:bg-gray-900 rounded-lg border dark:border-gray-800 overflow-hidden hover:shadow-lg transition-shadow duration-300 ${className}`}
      >
        <Link href={`/courses/${course.id}`} className="block">
          <div className="flex">
            <div className="relative w-32 h-32 shrink-0">
              <Image
                src={course.thumbnail}
                alt={course.title}
                fill
                className="object-cover"
                sizes="128px"
              />
              {!course.published && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="text-xs text-white font-medium px-2 py-1 bg-black/70 rounded">
                    Draft
                  </span>
                </div>
              )}
            </div>

            <div className="flex-1 p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
                    {course.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                    {truncateText(course.description, 100)}
                  </p>
                </div>
                <div className="ml-4 text-right">
                  <div className="text-lg font-bold text-gray-900 dark:text-white">
                    {formatPrice(course.price)}
                  </div>
                  {course.averageRating && (
                    <div className="flex items-center justify-end mt-1">
                      <Star className="h-3 w-3 text-yellow-500 fill-current" />
                      <span className="text-xs text-gray-600 dark:text-gray-400 ml-1">
                        {formatRating(course.averageRating)}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                  {course.level && (
                    <Badge
                      variant="outline"
                      className={`text-xs px-2 py-0.5 ${getLevelColor(course.level)}`}
                    >
                      {course.level}
                    </Badge>
                  )}
                  {course.totalLessons && (
                    <span className="flex items-center">
                      <BookOpen className="h-3 w-3 mr-1" />
                      {course.totalLessons} lessons
                    </span>
                  )}
                </div>

                {showInstructor && course.instructor && (
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <div className="h-6 w-6 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center mr-2">
                      {course.instructor.image ? (
                        <Image
                          src={course.instructor.image}
                          alt={course.instructor.name}
                          width={24}
                          height={24}
                          className="rounded-full"
                        />
                      ) : (
                        <span className="text-xs font-medium">
                          {getInitials(course.instructor.name)}
                        </span>
                      )}
                    </div>
                    {truncateText(course.instructor.name, 15)}
                  </div>
                )}
              </div>
            </div>
          </div>
        </Link>
      </div>
    );
  }

  // Default Variant (Most Common)
  return (
    <div
      className={`group bg-white dark:bg-gray-900 rounded-xl border dark:border-gray-800 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${className}`}
    >
      <Link href={`/courses/${course.id}`} className="block h-full">
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-800">
          <Image
            src={course.thumbnail}
            alt={course.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {!course.published && (
              <Badge variant="secondary" className="px-2 py-1 text-xs bg-black/70 text-white">
                <Eye className="h-3 w-3 mr-1" />
                Draft
              </Badge>
            )}
            {course.featured && (
              <Badge variant="secondary" className="px-2 py-1 text-xs bg-yellow-500 text-white">
                <Award className="h-3 w-3 mr-1" />
                Featured
              </Badge>
            )}
            {course.price === 0 && (
              <Badge variant="secondary" className="px-2 py-1 text-xs bg-green-500 text-white">
                Free
              </Badge>
            )}
          </div>

          {isEnrolled && (
            <div className="absolute top-3 right-3">
              <Badge variant="secondary" className="px-2 py-1 text-xs bg-blue-500 text-white">
                <CheckCircle className="h-3 w-3 mr-1" />
                Enrolled
              </Badge>
            </div>
          )}

          {showProgress && isEnrolled && (
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gray-200 dark:bg-gray-700">
              <div
                className="h-full bg-green-500 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs px-2 py-1">
                {course.category}
              </Badge>
              {course.level && (
                <Badge
                  variant="outline"
                  className={`text-xs px-2 py-1 ${getLevelColor(course.level)}`}
                >
                  {course.level}
                </Badge>
              )}
            </div>

            {onWishlistToggle && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onWishlistToggle();
                }}
              >
                <svg
                  className={`h-4 w-4 ${isWishlisted ? "fill-red-500 text-red-500" : "text-gray-400"}`}
                  fill={isWishlisted ? "currentColor" : "none"}
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </Button>
            )}
          </div>

          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
            {course.title}
          </h3>

          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
            {truncateText(course.description, 120)}
          </p>

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              {course.averageRating && (
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="ml-1 text-sm font-medium text-gray-900 dark:text-white">
                    {formatRating(course.averageRating)}
                  </span>
                  <span className="ml-1 text-xs text-gray-500 dark:text-gray-400">
                    ({course.totalRatings || 0})
                  </span>
                </div>
              )}
              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                <Users className="h-4 w-4 mr-1" />
                {formatEnrolledStudents(course.enrolledStudents)}
              </div>
              {course.totalDuration && (
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <Clock className="h-4 w-4 mr-1" />
                  {formatDuration(course.totalDuration)}
                </div>
              )}
            </div>
            {course.totalLessons && (
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {course.totalLessons} lessons
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-4 border-t dark:border-gray-800">
            {showInstructor && course.instructor && (
              <div className="flex items-center">
                <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center mr-2 overflow-hidden">
                  {course.instructor.image ? (
                    <Image
                      src={course.instructor.image}
                      alt={course.instructor.name}
                      width={32}
                      height={32}
                      className="rounded-full object-cover"
                    />
                  ) : (
                    <User className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {truncateText(course.instructor.name, 20)}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Instructor</p>
                </div>
              </div>
            )}

            <div className="flex items-center space-x-2">
              <div className="text-right">
                <div className="text-xl font-bold text-gray-900 dark:text-white">
                  {formatPrice(course.price)}
                </div>
                {course.price > 0 && (
                  <div className="text-xs text-gray-500 dark:text-gray-400">One-time payment</div>
                )}
              </div>
              <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
            </div>
          </div>

          {showProgress && isEnrolled && (
            <div className="mt-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Your progress
                </span>
                <span className="text-sm font-bold text-gray-900 dark:text-white">{progress}%</span>
              </div>
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </Link>
    </div>
  );
}

// Detailed Variant
function DetailedCourseCard({
  course,
  className,
}: {
  course: CourseCardProps["course"];
  className?: string;
}) {
  // Reuse helpers from parent
  const formatDuration = (totalDuration?: number) => {
    if (!totalDuration) return "0m";
    const hours = Math.floor(totalDuration / 60);
    const minutes = totalDuration % 60;
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  };

  const formatEnrolledStudents = (enrolledStudents?: number | null) =>
    (enrolledStudents || 0).toLocaleString();
  const formatRating = (rating?: number | null) => rating?.toFixed(1) || "0.0";

  return (
    <div
      className={`bg-white dark:bg-gray-900 rounded-2xl border dark:border-gray-800 overflow-hidden shadow-xl ${className}`}
    >
      <div className="md:flex">
        <div className="md:w-2/5 relative">
          <div className="relative h-64 md:h-full">
            <Image
              src={course.thumbnail}
              alt={course.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
            {course.price === 0 && (
              <div className="absolute top-4 right-4">
                <Badge className="px-3 py-1 text-sm bg-green-500 text-white">Free</Badge>
              </div>
            )}
          </div>
        </div>

        <div className="md:w-3/5 p-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="px-3 py-1">
                  {course.category}
                </Badge>
                {course.level && (
                  <Badge variant="outline" className="px-3 py-1">
                    {course.level}
                  </Badge>
                )}
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {course.title}
              </h2>
            </div>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">
              {course.price === 0 ? "Free" : `$${course.price.toFixed(2)}`}
            </div>
          </div>

          <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            {course.description}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {course.totalLessons || 0}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Lessons</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatDuration(course.totalDuration)}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Duration</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatRating(course.averageRating)}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Rating</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatEnrolledStudents(course.enrolledStudents)}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Students</div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 border-t dark:border-gray-800">
            {course.instructor && (
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center mr-3 overflow-hidden">
                  {course.instructor.image ? (
                    <Image
                      src={course.instructor.image}
                      alt={course.instructor.name}
                      width={40}
                      height={40}
                      className="rounded-full object-cover"
                    />
                  ) : (
                    <User className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {course.instructor.name}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Course Instructor</p>
                </div>
              </div>
            )}

            <div className="flex space-x-3">
              <Link href={`/courses/${course.id}`}>
                <Button variant="outline" size="lg">
                  View Details
                </Button>
              </Link>
              <Link href={`/courses/${course.id}/enroll`}>
                <Button size="lg">Enroll Now</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Skeleton
export function CourseCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border dark:border-gray-800 overflow-hidden animate-pulse">
      <div className="aspect-video bg-gray-200 dark:bg-gray-700" />
      <div className="p-5">
        <div className="flex justify-between mb-3">
          <div className="h-6 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
        </div>
        <div className="h-6 w-3/4 bg-gray-200 dark:bg-gray-700 rounded mb-2" />
        <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded mb-4" />
        <div className="flex justify-between mb-4">
          <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
        </div>
        <div className="flex justify-between pt-4 border-t dark:border-gray-800">
          <div className="flex items-center">
            <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700 mr-2" />
            <div>
              <div className="h-3 w-20 bg-gray-200 dark:bg-gray-700 rounded mb-1" />
              <div className="h-2 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>
          </div>
          <div className="h-5 w-5 rounded-full bg-gray-200 dark:bg-gray-700" />
        </div>
      </div>
    </div>
  );
}

// Export variants
CourseCard.Detailed = DetailedCourseCard;
CourseCard.Skeleton = CourseCardSkeleton;
```

## 📄 components\courses\course-curriculum.tsx
```tsx
// components/courses/course-curriculum.tsx
"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Lock,
  PlayCircle,
  CheckCircle,
  Clock,
  FileText,
  Download,
  BarChart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface Lesson {
  id: string;
  title: string;
  description?: string;
  duration: number;
  order: number;
  isPreview: boolean;
  isCompleted?: boolean;
  type: "video" | "article" | "quiz" | "assignment";
  resources?: Array<{
    id: string;
    title: string;
    type: string;
    url: string;
    size?: number;
  }>;
}

interface Section {
  id: string;
  title: string;
  description?: string;
  lessons: Lesson[];
  isExpanded?: boolean;
}

interface CourseCurriculumProps {
  sections: Section[];
  totalLessons: number;
  totalDuration: number;
  completedLessons: number;
  isEnrolled: boolean;
  courseId: string;
  onLessonClick?: (lessonId: string) => void;
}

export default function CourseCurriculum({
  sections: initialSections,
  totalLessons,
  totalDuration,
  completedLessons,
  isEnrolled,
  courseId,
  onLessonClick,
}: CourseCurriculumProps) {
  const [sections, setSections] = useState<Section[]>(
    initialSections.map((section) => ({
      ...section,
      isExpanded: section.id === initialSections[0]?.id,
    })),
  );

  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set([initialSections[0]?.id]),
  );

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) {
        next.delete(sectionId);
      } else {
        next.add(sectionId);
      }
      return next;
    });
  };

  const expandAllSections = () => {
    setExpandedSections(new Set(sections.map((s) => s.id)));
  };

  const collapseAllSections = () => {
    setExpandedSections(new Set());
  };

  const getLessonIcon = (type: Lesson["type"]) => {
    switch (type) {
      case "video":
        return <PlayCircle className="h-5 w-5 text-blue-500" />;
      case "article":
        return <FileText className="h-5 w-5 text-green-500" />;
      case "quiz":
        return <BarChart className="h-5 w-5 text-purple-500" />;
      case "assignment":
        return <Download className="h-5 w-5 text-orange-500" />;
      default:
        return <PlayCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const progressPercentage =
    totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border dark:border-gray-800 shadow-sm">
      <div className="p-6 border-b dark:border-gray-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Course Curriculum</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              {totalLessons} lessons • {formatDuration(totalDuration)}
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-32">
                <Progress value={progressPercentage} className="h-2" />
              </div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {progressPercentage}%
              </span>
            </div>

            <div className="flex space-x-2">
              <Button variant="outline" size="sm" onClick={expandAllSections} className="text-sm">
                Expand All
              </Button>
              <Button variant="outline" size="sm" onClick={collapseAllSections} className="text-sm">
                Collapse All
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="divide-y dark:divide-gray-800">
        {sections.map((section) => (
          <div key={section.id} className="overflow-hidden">
            {/* Section Header */}
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <div className="flex items-start space-x-4">
                <div className="shrink-0">
                  {expandedSections.has(section.id) ? (
                    <ChevronUp className="h-5 w-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-500" />
                  )}
                </div>
                <div className="text-left">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {section.title}
                  </h3>
                  {section.description && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {section.description}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {section.lessons.length} lessons
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {formatDuration(
                    section.lessons.reduce((sum, lesson) => sum + lesson.duration, 0),
                  )}
                </span>
              </div>
            </button>

            {/* Section Content */}
            {expandedSections.has(section.id) && (
              <div className="px-6 pb-4">
                <div className="space-y-3">
                  {section.lessons.map((lesson) => {
                    const canAccess = isEnrolled || lesson.isPreview;

                    return (
                      <div
                        key={lesson.id}
                        className={`group flex items-center justify-between p-4 rounded-lg border dark:border-gray-800 ${
                          canAccess
                            ? "hover:bg-blue-50 dark:hover:bg-blue-900/20 cursor-pointer"
                            : "bg-gray-50 dark:bg-gray-800/50"
                        } transition-colors`}
                        onClick={() => canAccess && onLessonClick?.(lesson.id)}
                      >
                        <div className="flex items-start space-x-4 flex-1">
                          <div className="shrink-0 pt-0.5">
                            {lesson.isCompleted ? (
                              <CheckCircle className="h-5 w-5 text-green-500" />
                            ) : (
                              getLessonIcon(lesson.type)
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2">
                              <h4
                                className={`font-medium ${
                                  canAccess
                                    ? "text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400"
                                    : "text-gray-500 dark:text-gray-400"
                                }`}
                              >
                                {lesson.title}
                              </h4>
                              {lesson.isPreview && (
                                <Badge variant="outline" className="text-xs">
                                  Preview
                                </Badge>
                              )}
                              {!canAccess && <Lock className="h-4 w-4 text-gray-400" />}
                            </div>

                            {lesson.description && (
                              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                {lesson.description}
                              </p>
                            )}

                            {lesson.resources && lesson.resources.length > 0 && (
                              <div className="flex flex-wrap gap-2 mt-2">
                                {lesson.resources.map((resource) => (
                                  <Badge key={resource.id} variant="secondary" className="text-xs">
                                    {resource.type}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1 text-sm text-gray-500 dark:text-gray-400">
                            <Clock className="h-4 w-4" />
                            <span>{formatDuration(lesson.duration)}</span>
                          </div>

                          {!canAccess && <Lock className="h-5 w-5 text-gray-400" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="px-6 py-4 border-t dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 rounded-b-xl">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalLessons}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Lessons</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{completedLessons}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatDuration(totalDuration)}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Duration</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Loading skeleton
export function CourseCurriculumSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border dark:border-gray-800 shadow-sm">
      <div className="p-6 border-b dark:border-gray-800">
        <div className="h-8 w-48 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
      </div>
      <div className="divide-y dark:divide-gray-800">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="p-6">
            <div className="h-6 w-64 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-4" />
            <div className="space-y-3">
              {[...Array(2)].map((_, j) => (
                <div key={j} className="h-16 bg-gray-100 dark:bg-gray-800 rounded animate-pulse" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
```

## 📄 components\courses\course-form.tsx
```tsx
// components/courses/course-form.tsx - UPDATED
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { X, Plus, Upload } from "lucide-react";
import { courseSchema, CourseInput } from "@/lib/validation";

// Create a form schema with proper defaults for form initialization
const courseFormSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title must be less than 100 characters"),
  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(2000, "Description must be less than 2000 characters"),
  price: z.coerce
    .number()
    .min(0, "Price cannot be negative")
    .max(10000, "Price cannot exceed $10,000"),
  category: z.string().min(1, "Category is required"),
  thumbnail: z.string().url("Must be a valid URL"),
  level: z.enum(["beginner", "intermediate", "advanced"]),
  language: z.string(),
  prerequisites: z.array(z.string()),
  objectives: z.array(z.string()),
});

type CourseFormData = z.infer<typeof courseFormSchema>;

const defaultValues: CourseFormData = {
  title: "",
  description: "",
  price: 0,
  category: "",
  thumbnail: "",
  level: "beginner",
  language: "English",
  prerequisites: [],
  objectives: [],
};

export function CourseForm({
  initialData,
  onSubmit,
  isSubmitting = false,
}: {
  initialData?: Partial<CourseFormData>;
  onSubmit: (data: CourseFormData) => Promise<void>;
  isSubmitting?: boolean;
}) {
  const router = useRouter();
  const [prerequisiteInput, setPrerequisiteInput] = useState("");
  const [objectiveInput, setObjectiveInput] = useState("");

  const form = useForm<CourseFormData>({
    resolver: zodResolver(courseFormSchema) as any,
    defaultValues: {
      ...defaultValues,
      ...initialData,
    },
  });

  const handleAddPrerequisite = () => {
    if (prerequisiteInput.trim()) {
      const current = form.getValues("prerequisites");
      form.setValue("prerequisites", [...current, prerequisiteInput.trim()]);
      setPrerequisiteInput("");
    }
  };

  const handleRemovePrerequisite = (index: number) => {
    const current = form.getValues("prerequisites");
    form.setValue(
      "prerequisites",
      current.filter((_, i) => i !== index),
    );
  };

  const handleAddObjective = () => {
    if (objectiveInput.trim()) {
      const current = form.getValues("objectives");
      form.setValue("objectives", [...current, objectiveInput.trim()]);
      setObjectiveInput("");
    }
  };

  const handleRemoveObjective = (index: number) => {
    const current = form.getValues("objectives");
    form.setValue(
      "objectives",
      current.filter((_, i) => i !== index),
    );
  };

  const handleSubmit = async (data: CourseFormData) => {
    try {
      await onSubmit(data);
      router.push("/instructor/courses");
    } catch (error) {
      console.error("Failed to submit form:", error);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
        <div className="grid gap-6 md:grid-cols-2">
          {/* Basic Information */}
          <div className="space-y-6 md:col-span-2">
            <h3 className="text-lg font-medium">Basic Information</h3>

            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Course Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Advanced React Patterns" {...field} />
                  </FormControl>
                  <FormDescription>
                    Make it clear and descriptive to attract students
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe what students will learn in this course..."
                      className="min-h-30"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Detailed description helps students understand course content
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="thumbnail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Thumbnail URL</FormLabel>
                  <FormControl>
                    <div className="flex gap-2">
                      <Input placeholder="https://example.com/image.jpg" {...field} />
                      <Button type="button" variant="outline">
                        <Upload className="h-4 w-4 mr-2" />
                        Upload
                      </Button>
                    </div>
                  </FormControl>
                  <FormDescription>Recommended size: 1280x720 pixels</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Course Details */}
          <div className="space-y-6">
            <h3 className="text-lg font-medium">Course Details</h3>

            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    value={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="web-development">Web Development</SelectItem>
                      <SelectItem value="mobile-development">Mobile Development</SelectItem>
                      <SelectItem value="data-science">Data Science</SelectItem>
                      <SelectItem value="design">Design</SelectItem>
                      <SelectItem value="business">Business</SelectItem>
                      <SelectItem value="marketing">Marketing</SelectItem>
                      <SelectItem value="photography">Photography</SelectItem>
                      <SelectItem value="music">Music</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="level"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Level</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    value={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="language"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Language</FormLabel>
                  <FormControl>
                    <Input placeholder="English" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="price"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Price ($)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="0.00"
                      {...field}
                      value={field.value}
                      onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                    />
                  </FormControl>
                  <FormDescription>Set 0 for free courses</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Requirements & Objectives */}
          <div className="space-y-6">
            <h3 className="text-lg font-medium">Requirements & Objectives</h3>

            <div className="space-y-4">
              <FormLabel>Prerequisites</FormLabel>
              <div className="flex gap-2">
                <Input
                  placeholder="e.g., Basic JavaScript knowledge"
                  value={prerequisiteInput}
                  onChange={(e) => setPrerequisiteInput(e.target.value)}
                  onKeyPress={(e) =>
                    e.key === "Enter" && (e.preventDefault(), handleAddPrerequisite())
                  }
                />
                <Button type="button" onClick={handleAddPrerequisite} size="icon">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {form.watch("prerequisites")?.map((prereq, index) => (
                  <Badge key={index} variant="secondary" className="pl-2">
                    {prereq}
                    <button
                      type="button"
                      onClick={() => handleRemovePrerequisite(index)}
                      className="ml-1 p-0.5 hover:bg-gray-200 rounded"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <FormLabel>Learning Objectives</FormLabel>
              <div className="flex gap-2">
                <Input
                  placeholder="What will students learn?"
                  value={objectiveInput}
                  onChange={(e) => setObjectiveInput(e.target.value)}
                  onKeyPress={(e) =>
                    e.key === "Enter" && (e.preventDefault(), handleAddObjective())
                  }
                />
                <Button type="button" onClick={handleAddObjective} size="icon">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-2">
                {form.watch("objectives")?.map((objective, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-blue-600" />
                    <span className="flex-1">{objective}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveObjective(index)}
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      <X className="h-4 w-4 text-gray-500" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4 pt-6 border-t">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Save Course"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
```

## 📄 components\courses\course-header.tsx
```tsx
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
  PlayCircle,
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
        console.error("Error sharing:", error);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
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
                variant={
                  course.level === "beginner"
                    ? "default"
                    : course.level === "intermediate"
                      ? "secondary"
                      : "destructive"
                }
                className="px-3 py-1"
              >
                {course.level.charAt(0).toUpperCase() + course.level.slice(1)}
              </Badge>
              {course.price === 0 && (
                <Badge
                  variant="outline"
                  className="px-3 py-1 bg-green-50 text-green-700 border-green-200"
                >
                  Free
                </Badge>
              )}
              {course.featured && (
                <Badge
                  variant="outline"
                  className="px-3 py-1 bg-yellow-50 text-yellow-700 border-yellow-200"
                >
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
                  <p className="text-sm text-gray-500 dark:text-gray-400">Students</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-purple-500" />
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {formatDuration(course.totalDuration)}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Duration</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <BookOpen className="h-5 w-5 text-green-500" />
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {course.totalLessons}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Lessons</p>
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
                    isImageLoading ? "opacity-0" : "opacity-100"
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
                    <p className="text-sm text-gray-500 dark:text-gray-400">One-time payment</p>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setIsBookmarked(!isBookmarked)}
                    className="rounded-full"
                  >
                    <Bookmark className={`h-5 w-5 ${isBookmarked ? "fill-current" : ""}`} />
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
                  <Button variant="outline" className="w-full py-6 text-lg font-semibold" size="lg">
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
```

## 📄 components\courses\course-sidebar.tsx
```tsx
// components/courses/course-sidebar.tsx
"use client";
import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  CheckCircle,
  Lock,
  PlayCircle,
  BookOpen,
  MessageSquare,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

interface CourseSidebarProps {
  course: any;
  enrollment: any;
  currentLesson: any;
  onLessonSelect: (lesson: any) => void;
}

export default function CourseSidebar({
  course,
  enrollment,
  currentLesson,
  onLessonSelect,
}: CourseSidebarProps) {
  const [expandedModules, setExpandedModules] = useState<string[]>([]);

  // Group lessons by modules (if we add module support)
  const modules = course.lessons.reduce((acc: any[], lesson: any, index: number) => {
    const moduleIndex = Math.floor(index / 5); // Temporary: 5 lessons per module
    if (!acc[moduleIndex]) {
      acc[moduleIndex] = {
        id: `module-${moduleIndex}`,
        title: `Module ${moduleIndex + 1}`,
        lessons: [],
      };
    }
    acc[moduleIndex].lessons.push(lesson);
    return acc;
  }, []);

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) =>
      prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId],
    );
  };

  const isLessonCompleted = (lessonId: string) => {
    return enrollment?.completedLessons?.includes(lessonId);
  };

  return (
    <div className="w-80 border-r bg-white overflow-y-auto">
      <div className="p-6 border-b">
        <h2 className="font-bold text-lg mb-2">{course.title}</h2>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Progress</span>
          <span className="font-semibold">{enrollment?.progress.toFixed(0)}%</span>
        </div>
        <Progress value={enrollment?.progress} className="h-2 mt-2" />
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-sm uppercase text-gray-500 mb-4">Course Content</h3>

        <div className="space-y-2">
          {modules.map((module: any) => (
            <div key={module.id} className="border rounded-lg overflow-hidden">
              <button
                onClick={() => toggleModule(module.id)}
                className="w-full px-4 py-3 flex items-center justify-between bg-gray-50 hover:bg-gray-100"
              >
                <div className="flex items-center">
                  {expandedModules.includes(module.id) ? (
                    <ChevronDown className="h-4 w-4 mr-2" />
                  ) : (
                    <ChevronRight className="h-4 w-4 mr-2" />
                  )}
                  <span className="font-medium">{module.title}</span>
                </div>
                <span className="text-sm text-gray-500">
                  {module.lessons.filter((l: any) => isLessonCompleted(l.id)).length}/
                  {module.lessons.length}
                </span>
              </button>

              {expandedModules.includes(module.id) && (
                <div className="border-t">
                  {module.lessons.map((lesson: any) => {
                    const isCompleted = isLessonCompleted(lesson.id);
                    const isCurrent = currentLesson?.id === lesson.id;

                    return (
                      <button
                        key={lesson.id}
                        onClick={() => onLessonSelect(lesson)}
                        className={cn(
                          "w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-gray-50",
                          isCurrent && "bg-blue-50 border-l-4 border-blue-500",
                        )}
                      >
                        <div className="shrink-0">
                          {isCompleted ? (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          ) : isCurrent ? (
                            <PlayCircle className="h-4 w-4 text-blue-500" />
                          ) : (
                            <div className="h-4 w-4 rounded-full border border-gray-300" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p
                            className={cn(
                              "text-sm font-medium",
                              isCompleted && "text-gray-500",
                              isCurrent && "text-blue-600",
                            )}
                          >
                            {lesson.title}
                          </p>
                          <p className="text-xs text-gray-500">
                            {Math.floor(lesson.duration / 60)}:
                            {(lesson.duration % 60).toString().padStart(2, "0")}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Course Resources */}
        <div className="mt-8">
          <h3 className="font-semibold text-sm uppercase text-gray-500 mb-4">Resources</h3>
          <div className="space-y-2">
            <button className="w-full px-4 py-3 flex items-center gap-3 text-left border rounded-lg hover:bg-gray-50">
              <div className="p-2 bg-blue-100 rounded">
                <BookOpen className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <p className="font-medium text-sm">Course Materials</p>
                <p className="text-xs text-gray-500">Downloadable resources</p>
              </div>
            </button>

            <button className="w-full px-4 py-3 flex items-center gap-3 text-left border rounded-lg hover:bg-gray-50">
              <div className="p-2 bg-green-100 rounded">
                <MessageSquare className="h-4 w-4 text-green-600" />
              </div>
              <div>
                <p className="font-medium text-sm">Q&A Forum</p>
                <p className="text-xs text-gray-500">Ask questions and discuss</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
```

## 📄 components\courses\courses-sort-select.tsx
```tsx
// components/courses/courses-sort-select.tsx
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CoursesSortSelectProps {
  defaultValue: string;
}

export default function CoursesSortSelect({ defaultValue }: CoursesSortSelectProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSortChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", value);
    router.push(`?${params.toString()}`);
  };

  return (
    <Select defaultValue={defaultValue} onValueChange={handleSortChange}>
      <SelectTrigger className="w-48">
        <SelectValue placeholder="Sort by" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="newest">Newest First</SelectItem>
        <SelectItem value="popular">Most Popular</SelectItem>
        <SelectItem value="price-low">Price: Low to High</SelectItem>
        <SelectItem value="price-high">Price: High to Low</SelectItem>
        <SelectItem value="rating">Highest Rated</SelectItem>
      </SelectContent>
    </Select>
  );
}
```

## 📄 components\courses\enroll-button.tsx
```tsx
// components/courses/enroll-button.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { ShoppingCart, CreditCard, Lock, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { toast } from "sonner";

interface EnrollButtonProps {
  courseId: string;
  courseTitle: string;
  price: number;
  isEnrolled: boolean;
  isPublished: boolean;
  className?: string;
  variant?: "default" | "outline" | "secondary" | "ghost" | "link" | "destructive";
  size?: "default" | "sm" | "lg" | "icon";
  showPrice?: boolean;
}

export default function EnrollButton({
  courseId,
  courseTitle,
  price,
  isEnrolled,
  isPublished,
  className,
  variant = "default",
  size = "default",
  showPrice = true,
}: EnrollButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"card" | "paypal" | null>(null);

  const { data: session, status } = useSession();
  const router = useRouter();

  const formatPrice = (price: number) => {
    return price === 0 ? "Free" : `$${price.toFixed(2)}`;
  };

  const handleEnroll = async () => {
    if (status === "loading") {
      toast.loading("Checking authentication...", {
        description: "Please wait",
      });
      return;
    }

    if (!session) {
      router.push(`/auth/signin?callbackUrl=/courses/${courseId}`);
      return;
    }

    if (isEnrolled) {
      router.push(`/learn/${courseId}`);
      return;
    }

    if (!isPublished) {
      toast.error("Course not available", {
        description: "This course is not published yet.",
      });
      return;
    }

    // For free courses, enroll directly
    if (price === 0) {
      await enrollCourse();
      return;
    }

    // For paid courses, open payment dialog
    setIsDialogOpen(true);
  };

  const enrollCourse = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/courses/${courseId}/enroll`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to enroll");
      }

      const data = await response.json();

      toast.success("Successfully enrolled!", {
        description: `You are now enrolled in "${courseTitle}"`,
      });

      // Redirect to learning page
      router.push(`/learn/${courseId}`);
      router.refresh();
    } catch (error: any) {
      toast.error("Enrollment failed", {
        description: error.message || "Something went wrong",
      });
    } finally {
      setIsLoading(false);
      setIsDialogOpen(false);
    }
  };

  const handlePayment = async () => {
    if (!paymentMethod) {
      toast.error("Select payment method", {
        description: "Please choose a payment method to continue",
      });
      return;
    }

    setIsLoading(true);

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // After "payment", enroll the user
      await enrollCourse();
    } catch (error) {
      toast.error("Payment failed", {
        description: "Please try again or use a different payment method",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getButtonText = () => {
    if (isEnrolled) {
      return "Continue Learning";
    }

    if (price === 0) {
      return "Enroll for Free";
    }

    return showPrice ? `Enroll Now - ${formatPrice(price)}` : "Enroll Now";
  };

  const getButtonIcon = () => {
    if (isLoading) {
      return <Loader2 className="h-4 w-4 animate-spin" />;
    }

    if (isEnrolled) {
      return <Check className="h-4 w-4" />;
    }

    return price > 0 ? <ShoppingCart className="h-4 w-4" /> : <Lock className="h-4 w-4" />;
  };

  return (
    <>
      <Button
        onClick={handleEnroll}
        variant={variant}
        size={size}
        disabled={isLoading || (!isPublished && !isEnrolled)}
        className={className}
      >
        {getButtonIcon()}
        <span className="ml-2">{getButtonText()}</span>
      </Button>

      {/* Payment Dialog for Paid Courses */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Complete Your Enrollment</DialogTitle>
            <DialogDescription>
              You're about to enroll in "{courseTitle}" for {formatPrice(price)}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Course Summary */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <span className="font-medium">Course Price</span>
                <span className="text-2xl font-bold text-green-600">{formatPrice(price)}</span>
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                Includes lifetime access, certificate, and all future updates
              </div>
            </div>

            {/* Payment Methods */}
            <div className="space-y-3">
              <h3 className="font-medium">Select Payment Method</h3>

              <Button
                type="button"
                variant={paymentMethod === "card" ? "default" : "outline"}
                className="w-full justify-start"
                onClick={() => setPaymentMethod("card")}
              >
                <CreditCard className="mr-2 h-5 w-5" />
                Credit/Debit Card
              </Button>

              <Button
                type="button"
                variant={paymentMethod === "paypal" ? "default" : "outline"}
                className="w-full justify-start"
                onClick={() => setPaymentMethod("paypal")}
              >
                <div className="mr-2 h-5 w-5 flex items-center justify-center font-bold text-blue-600">
                  PP
                </div>
                PayPal
              </Button>
            </div>

            {/* Guarantee */}
            <Alert className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
              <Check className="h-4 w-4" />
              <AlertTitle>30-Day Money-Back Guarantee</AlertTitle>
              <AlertDescription>
                If you're not satisfied, get a full refund within 30 days.
              </AlertDescription>
            </Alert>
          </div>

          <DialogFooter className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => setIsDialogOpen(false)} disabled={isLoading}>
              Cancel
            </Button>
            <Button
              onClick={handlePayment}
              disabled={isLoading || !paymentMethod}
              className="flex-1"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                `Pay ${formatPrice(price)}`
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
```

## 📄 components\courses\FeaturedCourses.tsx
```tsx
// components/courses/FeaturedCourses.tsx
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
```

## 📄 components\courses\instructor\BasicInfoStep.tsx
```tsx
// components/courses/instructor/BasicInfoStep.tsx
import { UseFormReturn } from "react-hook-form";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CourseThumbnailUpload } from "@/components/upload/CourseThumbnailUpload";

export default function BasicInfoStep({ form }: { form: UseFormReturn<any> }) {
  return (
    <div className="space-y-6">
      <FormField
        control={form.control}
        name="title"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Course Title</FormLabel>
            <FormControl>
              <Input placeholder="Complete React & Next.js" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="description"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Description</FormLabel>
            <FormControl>
              <Textarea
                placeholder="What will students learn in this course..."
                className="min-h-[120px]"
                {...field}
              />
            </FormControl>
            <FormDescription>Minimum 50 characters</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Web Development">Web Development</SelectItem>
                  <SelectItem value="Mobile Development">Mobile Development</SelectItem>
                  <SelectItem value="Data Science">Data Science</SelectItem>
                  <SelectItem value="Design">Design</SelectItem>
                  <SelectItem value="Business">Business</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="level"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Level</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select level" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="thumbnail"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Course Thumbnail</FormLabel>
              <FormControl>
                <CourseThumbnailUpload
                  // value={field.value ? [field.value] : []}
                  // onChange={(files) => field.onChange(files[0]?.url || "")}
                  value={field.value}   
                  onChange={field.onChange}
                />
              </FormControl>
              <FormDescription>Recommended size: 1280×720</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
}
```

## 📄 components\courses\instructor\CurriculumStep.tsx
```tsx
// components/courses/instructor/CurriculumStep.tsx
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { GripVertical, Plus, Trash2, Edit2, Save, X } from "lucide-react";
import { toast } from "sonner";
import { LessonVideoUpload } from "@/components/upload/LessonVideoUpload";

interface Lesson {
  id?: string;
  title: string;
  description?: string;
  videoUrl?: string;
  order: number;
}

export default function CurriculumStep({ courseId }: { courseId: string | null }) {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<Lesson>>({});

  useEffect(() => {
    if (courseId) fetchLessons();
  }, [courseId]);

  const fetchLessons = async () => {
    try {
      const res = await fetch(`/api/courses/${courseId}/lessons`);
      const data = await res.json();
      setLessons(data || []);
    } catch {
      toast.error("Failed to load lessons");
    }
  };

  const addLesson = async () => {
    if (!courseId) {
      toast.error("Please save basic info first");
      return;
    }

    try {
      const res = await fetch(`/api/courses/${courseId}/lessons`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "New Lesson",
          order: lessons.length + 1,
        }),
      });

      if (res.ok) {
        const newLesson = await res.json();
        setLessons([...lessons, newLesson]);
        toast.success("Lesson added");
      }
    } catch {
      toast.error("Failed to add lesson");
    }
  };

  const updateLesson = async (id: string) => {
    try {
      const res = await fetch(`/api/courses/${courseId}/lessons/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editData),
      });

      if (res.ok) {
        const updated = await res.json();
        setLessons(lessons.map((l) => (l.id === id ? updated : l)));
        setEditingId(null);
        toast.success("Lesson updated");
      }
    } catch {
      toast.error("Failed to update");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Course Curriculum</h3>
        <Button onClick={addLesson} disabled={!courseId}>
          <Plus className="mr-2 h-4 w-4" />
          Add Lesson
        </Button>
      </div>

      {!courseId && (
        <div className="text-center py-12 text-muted-foreground">
          Save basic information first to add lessons
        </div>
      )}

      {lessons.length === 0 && courseId && (
        <div className="text-center py-12 text-muted-foreground">
          No lessons yet. Click "Add Lesson" to start.
        </div>
      )}

      <div className="space-y-4">
        {lessons.map((lesson) => (
          <div
            key={lesson.id}
            className="border rounded-lg p-4 bg-card hover:bg-accent/30 transition-colors"
          >
            {editingId === lesson.id ? (
              <div className="space-y-4">
                <Input
                  value={editData.title}
                  onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                  placeholder="Lesson title"
                />

                <Textarea
                  value={editData.description || ""}
                  onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                  placeholder="Lesson description (optional)"
                  rows={3}
                />

                <LessonVideoUpload
                  value={editData.videoUrl || ""}
  onChange={(url) => setEditData({ ...editData, videoUrl: url })}
                />

                <div className="flex gap-2">
                  <Button size="sm" onClick={() => updateLesson(lesson.id!)}>
                    <Save className="mr-2 h-4 w-4" />
                    Save
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setEditingId(null)}>
                    <X className="mr-2 h-4 w-4" />
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
                  <div>
                    <p className="font-medium">{lesson.title}</p>
                    {lesson.videoUrl && <Badge variant="outline" className="mt-1">Video</Badge>}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => {
                      setEditingId(lesson.id!);
                      setEditData(lesson);
                    }}
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="ghost" className="text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
```

## 📄 components\courses\instructor\PricingStep.tsx
```tsx
// components/courses/instructor/PricingStep.tsx
import { UseFormReturn } from "react-hook-form";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

export default function PricingStep({ form }: { form: UseFormReturn<any> }) {
  return (
    <div className="space-y-6 max-w-md">
      <FormField
        control={form.control}
        name="price"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Course Price (USD)</FormLabel>
            <FormControl>
              <Input
                type="number"
                min="0"
                step="0.01"
                placeholder="0 for free course"
                {...field}
                onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
              />
            </FormControl>
            <FormDescription>
              {field.value === 0
                ? "This will be a free course"
                : `You will earn approximately $${(field.value * 0.8).toFixed(2)} per enrollment (80%)`}
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
```

## 📄 components\courses\instructor\PublishStep.tsx
```tsx
// components/courses/instructor/PublishStep.tsx
import { UseFormReturn } from "react-hook-form";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
} from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle2, AlertCircle } from "lucide-react";

export default function PublishStep({
  form,
  courseId,
}: {
  form: UseFormReturn<any>;
  courseId: string | null;
}) {
  const title = form.watch("title");
  const description = form.watch("description");
  const thumbnail = form.watch("thumbnail");
  const price = form.watch("price");

  const isValid =
    title?.length >= 5 &&
    description?.length >= 50 &&
    thumbnail &&
    price >= 0;

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h3 className="text-lg font-medium">Ready to Publish?</h3>

        <div className="grid gap-3">
          <div className="flex items-center gap-3">
            {title?.length >= 5 ? (
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            ) : (
              <AlertCircle className="h-5 w-5 text-amber-600" />
            )}
            <span>Title (min 5 characters)</span>
          </div>

          <div className="flex items-center gap-3">
            {description?.length >= 50 ? (
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            ) : (
              <AlertCircle className="h-5 w-5 text-amber-600" />
            )}
            <span>Description (min 50 characters)</span>
          </div>

          <div className="flex items-center gap-3">
            {thumbnail ? (
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            ) : (
              <AlertCircle className="h-5 w-5 text-amber-600" />
            )}
            <span>Thumbnail uploaded</span>
          </div>

          <div className="flex items-center gap-3">
            {price >= 0 ? (
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            ) : (
              <AlertCircle className="h-5 w-5 text-amber-600" />
            )}
            <span>Valid price set</span>
          </div>
        </div>
      </div>

      <FormField
        control={form.control}
        name="published"
        render={({ field }) => (
          <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <FormLabel className="text-base">Make course public</FormLabel>
              <FormDescription>
                Students will be able to find and enroll in this course
              </FormDescription>
            </div>
            <FormControl>
              <Switch
                checked={field.value}
                onCheckedChange={field.onChange}
                disabled={!isValid}
              />
            </FormControl>
          </FormItem>
        )}
      />

      {!isValid && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Please complete all required fields before publishing
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
```

## 📄 components\courses\instructor-card.tsx
```tsx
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
  GraduationCap,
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
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      month: "long",
      year: "numeric",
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
      <div
        className={`bg-white dark:bg-gray-900 rounded-lg border dark:border-gray-800 p-4 ${className}`}
      >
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
                <span className="text-xs font-medium ml-1">{instructor.rating.toFixed(1)}</span>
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
    <div
      className={`bg-white dark:bg-gray-900 rounded-xl border dark:border-gray-800 overflow-hidden ${className}`}
    >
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
              <p className="text-lg text-gray-700 dark:text-gray-300 mt-1">{instructor.title}</p>
            )}

            {instructor.company && (
              <p className="text-gray-600 dark:text-gray-400">{instructor.company}</p>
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
                  <span className="ml-1">{instructor.totalStudents.toLocaleString()} students</span>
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
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">About</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{instructor.bio}</p>
          </div>
        )}

        {/* Expertise */}
        {instructor.expertise && instructor.expertise.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Expertise</h3>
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
              <div
                className={`h-2 w-2 rounded-full mr-3 ${instructor.isActive ? "bg-green-500" : "bg-gray-400"}`}
              />
              <span className="text-gray-600 dark:text-gray-400">
                {instructor.isActive ? "Active" : "Inactive"}
              </span>
            </div>
          )}
        </div>

        {/* Social Links */}
        {instructor.socialLinks && (
          <div className="pt-4 border-t dark:border-gray-800">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Connect</h3>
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
            <Button className="w-full">View Courses</Button>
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
```

## 📄 components\courses\lesson-ai-tutor.tsx
```tsx
// components/courses/lesson-ai-tutor.tsx
"use client";

import { useChat } from "@ai-sdk/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Send, Bot, User } from "lucide-react";
import { useState, useEffect } from "react";

interface LessonAITutorProps {
  lessonTitle: string;
  courseTitle: string;
}

export default function LessonAITutor({ lessonTitle, courseTitle }: LessonAITutorProps) {
  const [input, setInput] = useState("");

  const { messages, sendMessage, status } = useChat();

  const isLoading = status === "streaming";

  // Send welcome message on first load
  useEffect(() => {
    if (messages.length === 0) {
      sendMessage({
        text: `🤖 Hi! I'm your AI Tutor for **${courseTitle}**  
Lesson: "${lessonTitle}"  

Ask me anything about this lesson — concepts, code, explanations, or summaries!`,
      });
    }
  }, [messages.length, sendMessage, courseTitle, lessonTitle]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    sendMessage({ text: input }); // ← Correct: only text, no role
    setInput("");
  };

  // Extract text from message parts
  const getMessageText = (message: any) => {
    if (message.parts && Array.isArray(message.parts)) {
      return message.parts.map((part: any) => part.text || "").join("");
    }
    return message.text || "";
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-4 border-b">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Bot className="h-5 w-5" />
          AI Tutor
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          {courseTitle} • {lessonTitle}
        </p>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0">
        <ScrollArea className="flex-1 px-4 py-4">
          <div className="space-y-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.role === "assistant" && (
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 mr-3">
                    <Bot className="h-5 w-5 text-primary-foreground" />
                  </div>
                )}

                <div
                  className={`max-w-[75%] px-4 py-3 rounded-2xl shadow-sm ${
                    m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
                  }`}
                >
                  {getMessageText(m)}
                </div>

                {m.role === "user" && (
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 ml-3">
                    <User className="h-5 w-5 text-primary-foreground" />
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 mr-3">
                  <Bot className="h-5 w-5 text-primary-foreground" />
                </div>
                <div className="bg-muted px-4 py-3 rounded-2xl">
                  <span className="animate-pulse">Typing...</span>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <form onSubmit={handleSubmit} className="p-4 border-t bg-background flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask about "${lessonTitle}"...`}
            disabled={isLoading}
            className="flex-1"
          />
          <Button type="submit" disabled={isLoading || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
```

## 📄 components\courses\lesson-player.tsx
```tsx
// // components/courses/lesson-player.tsx
// "use client";

// import { useState, useEffect, useRef } from "react";
// import { Button } from "@/components/ui/button";
// import { Progress } from "@/components/ui/progress";
// import { Play, Pause, Maximize, CheckCircle, Clock, FileText } from "lucide-react";
// import Link from "next/link";

// interface LessonPlayerProps {
//   courseId: string;
//   lesson: {
//     id: string;
//     title: string;
//     description?: string;
//     videoUrl: string;
//     duration: number;
//     content?: string;
//     assignment?: boolean; // Optional: flag if lesson has assignment
//   };
//   enrollment?: {
//     id: string;
//     progress: number;
//     completedLessons: string[];
//   };
//   onComplete?: () => void;
// }

// export default function LessonPlayer({
//   courseId,
//   lesson,
//   enrollment,
//   onComplete,
// }: LessonPlayerProps) {
//   const videoRef = useRef<HTMLVideoElement>(null);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [currentTime, setCurrentTime] = useState(0);
//   const [duration, setDuration] = useState(0);
//   const [isCompleted, setIsCompleted] = useState(false);
//   const [watchedTime, setWatchedTime] = useState(0);

//   // Check if lesson is already completed
//   useEffect(() => {
//     if (enrollment?.completedLessons?.includes(lesson.id)) {
//       setIsCompleted(true);
//     }
//   }, [enrollment, lesson.id]);

//   // Track watched time and auto-complete at 90%
//   useEffect(() => {
//     const interval = setInterval(() => {
//       if (isPlaying && videoRef.current) {
//         const newWatchedTime = Math.floor(videoRef.current.currentTime);
//         setWatchedTime(newWatchedTime);

//         if (duration > 0 && newWatchedTime >= duration * 0.9 && !isCompleted) {
//           handleComplete();
//         }
//       }
//     }, 1000);

//     return () => clearInterval(interval);
//   }, [isPlaying, duration, isCompleted]);

//   const handlePlayPause = () => {
//     if (videoRef.current) {
//       if (isPlaying) {
//         videoRef.current.pause();
//       } else {
//         videoRef.current.play();
//       }
//       setIsPlaying(!isPlaying);
//     }
//   };

//   const handleTimeUpdate = () => {
//     if (videoRef.current) {
//       setCurrentTime(videoRef.current.currentTime);
//     }
//   };

//   const handleLoadedMetadata = () => {
//     if (videoRef.current) {
//       setDuration(videoRef.current.duration);
//     }
//   };

//   const handleSeek = (time: number) => {
//     if (videoRef.current) {
//       videoRef.current.currentTime = time;
//       setCurrentTime(time);
//     }
//   };

//   const handleComplete = async () => {
//     if (!isCompleted) {
//       setIsCompleted(true);

//       try {
//         await fetch(`/api/courses/${courseId}/lessons/${lesson.id}/progress`, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             completed: true,
//             watchedTime: Math.floor(watchedTime),
//           }),
//         });

//         if (onComplete) {
//           onComplete();
//         }
//       } catch (error) {
//         console.error("Failed to update progress:", error);
//       }
//     }
//   };

//   const formatTime = (seconds: number) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = Math.floor(seconds % 60);
//     return `${mins}:${secs.toString().padStart(2, "0")}`;
//   };

//   const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

//   return (
//     <div className="space-y-8">
//       {/* Video Player */}
//       <div className="relative bg-black rounded-lg overflow-hidden">
//         <video
//           ref={videoRef}
//           src={lesson.videoUrl}
//           className="w-full aspect-video"
//           onTimeUpdate={handleTimeUpdate}
//           onLoadedMetadata={handleLoadedMetadata}
//           onEnded={handleComplete}
//           controls
//         />

//         {/* Custom Controls Overlay */}
//         <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent p-4">
//           <div className="flex items-center justify-between">
//             <Button
//               size="icon"
//               variant="ghost"
//               className="text-white hover:bg-white/20"
//               onClick={handlePlayPause}
//             >
//               {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
//             </Button>

//             <div className="flex-1 mx-4">
//               <Progress
//                 value={progressPercentage}
//                 className="h-2 bg-white/30"
//                 onClick={(e) => {
//                   const rect = e.currentTarget.getBoundingClientRect();
//                   const percent = (e.clientX - rect.left) / rect.width;
//                   handleSeek(percent * duration);
//                 }}
//               />
//             </div>

//             <div className="text-white text-sm">
//               {formatTime(currentTime)} / {formatTime(duration)}
//             </div>

//             <Button
//               size="icon"
//               variant="ghost"
//               className="text-white hover:bg-white/20 ml-2"
//               onClick={() => videoRef.current?.requestFullscreen()}
//             >
//               <Maximize className="h-5 w-5" />
//             </Button>
//           </div>
//         </div>
//       </div>

//       {/* Lesson Info and Actions */}
//       <div className="space-y-6">
//         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//           <div className="flex items-center space-x-6 text-sm text-gray-600">
//             <div className="flex items-center">
//               <Clock className="h-4 w-4 mr-1" />
//               {lesson.duration} minutes
//             </div>
//             {isCompleted && (
//               <div className="flex items-center text-green-600">
//                 <CheckCircle className="h-4 w-4 mr-1" />
//                 Completed
//               </div>
//             )}
//           </div>

//           <div className="flex items-center gap-3">
//             {/* Assignment Submission Link */}
//             <Link href={`/learn/${courseId}/lessons/${lesson.id}/assignment`}>
//               <Button variant="outline">
//                 <FileText className="h-4 w-4 mr-2" />
//                 Submit Assignment
//               </Button>
//             </Link>

//             {/* Mark Complete Button */}
//             <Button onClick={handleComplete} disabled={isCompleted}>
//               <CheckCircle className="h-4 w-4 mr-2" />
//               {isCompleted ? "Completed" : "Mark as Complete"}
//             </Button>
//           </div>
//         </div>

//         {/* Lesson Description */}
//         {lesson.description && (
//           <div className="prose max-w-none">
//             <h3 className="text-lg font-semibold mb-2">About this lesson</h3>
//             <p className="text-gray-700 leading-relaxed">{lesson.description}</p>
//           </div>
//         )}

//         {/* Lesson Content (Rich Text) */}
//         {lesson.content && (
//           <div className="prose max-w-none">
//             <h3 className="text-lg font-semibold mb-2">Lesson Content</h3>
//             <div
//               className="text-gray-700 prose prose-sm"
//               dangerouslySetInnerHTML={{ __html: lesson.content }}
//             />
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// components/courses/lesson-player.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";

// Define props interface (this is required for TypeScript to recognize props)
interface LessonPlayerProps {
  videoUrl: string;
  title: string;
  posterUrl?: string;
  onTimeUpdate?: (time: number) => void;  // fixed: explicit number type (no implicit any)
  className?: string;
}

export default function LessonPlayer({
  videoUrl,
  title,
  posterUrl,
  onTimeUpdate,
  className = "",
}: LessonPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedData = () => setIsLoading(false);
    const handleError = () => {
      setIsLoading(false);
      setHasError(true);
    };
    const handleTimeUpdate = () => {
      if (onTimeUpdate) onTimeUpdate(video.currentTime);
    };

    video.addEventListener("loadeddata", handleLoadedData);
    video.addEventListener("error", handleError);
    video.addEventListener("timeupdate", handleTimeUpdate);

    return () => {
      video.removeEventListener("loadeddata", handleLoadedData);
      video.removeEventListener("error", handleError);
      video.removeEventListener("timeupdate", handleTimeUpdate);
    };
  }, [onTimeUpdate]);

  if (hasError) {
    return (
      <div className="w-full aspect-video bg-gray-900 flex items-center justify-center text-white">
        <div className="text-center p-6">
          <p className="text-lg mb-2">Failed to load video</p>
          <p className="text-sm opacity-70">Please check the URL or contact support</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full rounded-lg overflow-hidden bg-black ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-10">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      )}

      <video
        ref={videoRef}
        src={videoUrl}
        poster={posterUrl}
        controls
        playsInline
        className="w-full h-full object-contain"
        title={title}
        crossOrigin="anonymous"
      >
        <source src={videoUrl} type="video/mp4" />
        <track kind="captions" srcLang="en" label="English captions (if available)" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
```

## 📄 components\dashboard\DashboardLayout.tsx
```tsx
// components/dashboard/DashboardLayout.tsx
"use client";

import { ReactNode, useState } from "react";
import { Sidebar } from "./Sidebar";
import { Course, Enrollment, Progress } from "@prisma/client";

interface DashboardLayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
  course?: Course;            // only for /learn/[courseId]
  enrollment?: Enrollment;    // only for /learn/[courseId]
  userProgress?: Progress[];  // only for /learn/[courseId]
}

export default function DashboardLayout({
  children,
  title,
  description,
  course,
  enrollment,
  userProgress,
}: DashboardLayoutProps) {
  const [currentLessonId, setCurrentLessonId] = useState("");
  const isCoursePage = !!course; // Sidebar only on course pages

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <div className="flex">
        {/* Sidebar: only for course/learning pages */}
        {isCoursePage && (
          <div className="hidden lg:block lg:w-64 lg:flex-shrink-0 border-r border-gray-200 dark:border-gray-800">
            <Sidebar
              course={course}
              currentLessonId={currentLessonId}
              setCurrentLessonId={setCurrentLessonId}
              userProgress={userProgress || []} // safe fallback
              enrollment={enrollment}
            />
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-gray-800 px-4 py-6 md:px-8">
            {title && (
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                {title}
              </h1>
            )}
            {description && (
              <p className="mt-1 text-gray-600 dark:text-gray-400">
                {description}
              </p>
            )}
          </header>

          <main className="p-4 md:p-6 lg:p-8 flex-1">{children}</main>
        </div>
      </div>
    </div>
  );
}
```

## 📄 components\dashboard\Sidebar.tsx
```tsx
// // components/dashboard/Sidebar.tsx
// import { CheckCircle2, Circle, PlayCircle } from "lucide-react";
// import { ScrollArea } from "@/components/ui/scroll-area";

// interface Props {
//   course: any;
//   currentLessonId: string;
//   setCurrentLessonId: (id: string) => void;
//   userProgress: any[];
//   enrollment: any;
// }

// export function Sidebar({ course, currentLessonId, setCurrentLessonId, userProgress, enrollment }: Props) {
//   const completedIds = new Set(enrollment.completedLessons || []);

//   return (
//     <div className="h-full flex flex-col">
//       <div className="p-6 border-b">
//         <h2 className="font-bold text-lg line-clamp-2">{course.title}</h2>
//         <div className="mt-4">
//           <div className="text-sm text-muted-foreground mb-2">
//             Progress: {enrollment.progress?.toFixed(0) || 0}%
//           </div>
//           <div className="w-full bg-muted rounded-full h-2">
//             <div
//               className="bg-primary h-2 rounded-full transition-all"
//               style={{ width: `${enrollment.progress || 0}%` }}
//             />
//           </div>
//         </div>
//       </div>

//       <ScrollArea className="flex-1">
//         <div className="p-4 space-y-2">
//           {course.lessons.map((lesson: any) => {
//             const isCurrent = lesson.id === currentLessonId;
//             const isCompleted = completedIds.has(lesson.id);

//             return (
//               <button
//                 key={lesson.id}
//                 onClick={() => setCurrentLessonId(lesson.id)}
//                 className={`w-full text-left p-4 rounded-lg border transition-all ${
//                   isCurrent
//                     ? "bg-primary text-primary-foreground border-primary"
//                     : "hover:bg-accent"
//                 }`}
//               >
//                 <div className="flex items-center gap-3">
//                   {isCompleted ? (
//                     <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
//                   ) : isCurrent ? (
//                     <PlayCircle className="h-5 w-5 flex-shrink-0" />
//                   ) : (
//                     <Circle className="h-5 w-5 text-muted-foreground flex-shrink-0" />
//                   )}

//                   <div className="min-w-0 flex-1">
//                     <p className={`font-medium truncate ${isCurrent ? "text-primary-foreground" : ""}`}>
//                       {lesson.title}
//                     </p>
//                     <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
//                       <span>Lesson {lesson.order}</span>
//                       {lesson.duration && <span>• {lesson.duration} min</span>}
//                     </div>
//                   </div>
//                 </div>
//               </button>
//             );
//           })}
//         </div>
//       </ScrollArea>
//     </div>
//   );
// }

// components/dashboard/Sidebar.tsx
import { CheckCircle2, Circle, PlayCircle } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Props {
  course?: any; // optional
  currentLessonId: string;
  setCurrentLessonId: (id: string) => void;
  userProgress?: any[]; // optional
  enrollment?: any; // optional
}

export function Sidebar({
  course,
  currentLessonId,
  setCurrentLessonId,
  userProgress = [], // safe default
  enrollment,
}: Props) {
  // Safe defaults
  const completedIds = new Set(enrollment?.completedLessons || []);
  const progress = enrollment?.progress ?? 0;

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 border-b">
        <h2 className="font-bold text-lg line-clamp-2">
          {course?.title || "Dashboard"}
        </h2>
        <div className="mt-4">
          <div className="text-sm text-muted-foreground mb-2">
            Progress: {progress.toFixed(0)}%
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-2">
          {course?.lessons?.length ? (
            course.lessons.map((lesson: any) => {
              const isCurrent = lesson.id === currentLessonId;
              const isCompleted = completedIds.has(lesson.id);

              return (
                <button
                  key={lesson.id}
                  onClick={() => setCurrentLessonId(lesson.id)}
                  className={`w-full text-left p-4 rounded-lg border transition-all ${
                    isCurrent
                      ? "bg-primary text-primary-foreground border-primary"
                      : "hover:bg-accent"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {isCompleted ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                    ) : isCurrent ? (
                      <PlayCircle className="h-5 w-5 flex-shrink-0" />
                    ) : (
                      <Circle className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                    )}

                    <div className="min-w-0 flex-1">
                      <p className={`font-medium truncate ${isCurrent ? "text-primary-foreground" : ""}`}>
                        {lesson.title}
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                        <span>Lesson {lesson.order}</span>
                        {lesson.duration && <span>• {lesson.duration} min</span>}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })
          ) : (
            <div className="p-4 text-center text-muted-foreground">
              No course content available
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
```

## 📄 components\dashboard\StatCard.tsx
```tsx
// components/dashboard/StatCard.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  description?: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  className?: string;
  variant?: "default" | "success" | "warning" | "danger";
}

export default function StatCard({
  title,
  value,
  icon,
  description,
  trend,
  trendValue,
  className,
  variant = "default",
}: StatCardProps) {
  const variantStyles = {
    default: "bg-white dark:bg-slate-800 border-gray-200 dark:border-gray-700",
    success: "bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800",
    warning: "bg-yellow-50 dark:bg-yellow-950/30 border-yellow-200 dark:border-yellow-800",
    danger: "bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800",
  };

  const trendColor = {
    up: "text-green-600 dark:text-green-400",
    down: "text-red-600 dark:text-red-400",
    neutral: "text-gray-500 dark:text-gray-400",
  };

  return (
    <Card className={cn(
      "border shadow-sm hover:shadow-md transition-all duration-200",
      variantStyles[variant],
      className
    )}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
          {title}
        </CardTitle>
        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
          {value}
        </div>

        {description && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {description}
          </p>
        )}

        {trend && trendValue && (
          <div className={cn("mt-3 flex items-center text-xs font-medium", trendColor[trend])}>
            {trend === "up" ? (
              <span>↑ {trendValue}</span>
            ) : trend === "down" ? (
              <span>↓ {trendValue}</span>
            ) : (
              <span>→ {trendValue}</span>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
```

## 📄 components\dashboard\TopCoursesTable.tsx
```tsx

```

## 📄 components\ErrorBoundary.tsx
```tsx
// app/components/ErrorBoundry.tsx
"use client";

import { Component, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import * as Sentry from "@sentry/nextjs";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    Sentry.captureException(error);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center">
            <AlertCircle className="h-16 w-16 text-destructive mb-4" />
            <h2 className="text-2xl font-bold mb-2">Something went wrong</h2>
            <p className="text-muted-foreground mb-6">Please refresh or try again later</p>
            <Button onClick={() => window.location.reload()}>Refresh Page</Button>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
```

## 📄 components\instructor\BasicInfoStep.tsx
```tsx

```

## 📄 components\instructor\CurriculumStep.tsx
```tsx

```

## 📄 components\instructor\EditCourseForm.tsx
```tsx
// components/instructor/EditCourseForm.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Plus,
  Edit,
  Trash2,
  Eye,
  Upload,
  Save,
  X,
  ChevronUp,
  ChevronDown,
  BarChart3,
  Loader2,
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import Link from "next/link";

// Define props interface → this fixes the type error
interface EditCourseFormProps {
  courseId: string;
}

export default function EditCourseForm({ courseId }: EditCourseFormProps) {
  const router = useRouter();

  const [course, setCourse] = useState<any>(null);
  const [lessons, setLessons] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [showLessonDialog, setShowLessonDialog] = useState(false);
  const [editingLesson, setEditingLesson] = useState<any>(null);

  // Fetch course + lessons on mount
  useEffect(() => {
    if (courseId) {
      fetchCourseAndLessons();
    }
  }, [courseId]);

  const fetchCourseAndLessons = async () => {
    setIsLoading(true);
    setFetchError(null);

    try {
      const response = await fetch(`/api/courses/${courseId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // if using cookies/session
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP ${response.status}`);
      }

      const data = await response.json();
      setCourse(data.course);
      setLessons(data.course.lessons || []);
    } catch (error: any) {
      console.error("Fetch error:", error);
      setFetchError(error.message || "Failed to load course data");
      toast.error("Could not load course. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Update single course field (optimistic + API)
  const handleCourseUpdate = async (field: string, value: any) => {
    // Optimistic update
    setCourse((prev: any) => ({ ...prev, [field]: value }));

    try {
      const response = await fetch(`/api/courses/${courseId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: value }),
      });

      if (!response.ok) {
        throw new Error("Failed to update");
      }

      toast.success(`${field} updated`);
    } catch (error) {
      toast.error(`Failed to update ${field}`);
      // Rollback on error (optional)
      fetchCourseAndLessons(); // refetch to restore correct state
    }
  };

  // Full course save
  const handleSaveCourse = async () => {
    setIsSaving(true);
    try {
      const response = await fetch(`/api/courses/${courseId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(course),
      });

      if (!response.ok) {
        throw new Error("Failed to save course");
      }

      toast.success("Course saved successfully");
    } catch (error) {
      toast.error("Failed to save course");
    } finally {
      setIsSaving(false);
    }
  };

  // Lesson CRUD
  const handleLessonSave = async (lessonData: any) => {
    const url = lessonData.id
      ? `/api/courses/${courseId}/lessons/${lessonData.id}`
      : `/api/courses/${courseId}/lessons`;

    const method = lessonData.id ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lessonData),
      });

      if (!response.ok) {
        throw new Error("Failed to save lesson");
      }

      const savedLesson = await response.json();

      if (lessonData.id) {
        setLessons(lessons.map((l) => (l.id === savedLesson.id ? savedLesson : l)));
      } else {
        setLessons([...lessons, savedLesson]);
      }

      setShowLessonDialog(false);
      setEditingLesson(null);
      toast.success("Lesson saved");
    } catch (error) {
      toast.error("Failed to save lesson");
    }
  };

  const handleLessonDelete = async (lessonId: string) => {
    if (!confirm("Are you sure you want to delete this lesson?")) return;

    try {
      const response = await fetch(`/api/courses/${courseId}/lessons/${lessonId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete lesson");
      }

      setLessons(lessons.filter((l) => l.id !== lessonId));
      toast.success("Lesson deleted");
    } catch (error) {
      toast.error("Failed to delete lesson");
    }
  };

  const moveLesson = async (index: number, direction: "up" | "down") => {
    if (
      (direction === "up" && index === 0) ||
      (direction === "down" && index === lessons.length - 1)
    ) {
      return;
    }

    const newIndex = direction === "up" ? index - 1 : index + 1;
    const updatedLessons = [...lessons];
    [updatedLessons[index], updatedLessons[newIndex]] = [
      updatedLessons[newIndex],
      updatedLessons[index],
    ];
    setLessons(updatedLessons);

    try {
      await fetch(`/api/courses/${courseId}/lessons/reorder`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lessons: updatedLessons.map((l, i) => ({ id: l.id, order: i + 1 })),
        }),
      });
    } catch (error) {
      console.error("Reorder failed:", error);
      toast.error("Failed to reorder lessons");
      // Rollback on error
      fetchCourseAndLessons();
    }
  };

  const handleCourseDelete = async () => {
    if (!confirm("Are you sure? This cannot be undone.")) return;

    try {
      const response = await fetch(`/api/courses/${courseId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete course");
      }

      toast.success("Course deleted");
      router.push("/instructor/courses");
    } catch (error) {
      toast.error("Failed to delete course");
    }
  };

  if (isLoading) {
    return (
      <DashboardLayout title="Loading Course...">
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
          <p className="text-lg text-gray-600 dark:text-gray-400">Loading course details...</p>
        </div>
      </DashboardLayout>
    );
  }

  if (fetchError || !course) {
    return (
      <DashboardLayout title="Error">
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
          <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-4">
            {fetchError || "Course not found"}
          </h2>
          <Button asChild>
            <Link href="/instructor/courses">Back to My Courses</Link>
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout
      title={`Edit: ${course.title}`}
      description="Update course details, curriculum, settings, and more."
    >
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              {course.title}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Course ID: {courseId} • Created {new Date(course.createdAt).toLocaleDateString()}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" asChild>
              <Link href={`/courses/${courseId}`} target="_blank">
                <Eye className="mr-2 h-4 w-4" />
                Preview Course
              </Link>
            </Button>
            <Button onClick={handleSaveCourse} disabled={isSaving}>
              {isSaving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </div>

        <Tabs defaultValue="basic" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 bg-gray-100 dark:bg-slate-800 rounded-lg p-1">
            <TabsTrigger value="basic">Basic Info</TabsTrigger>
            <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Basic Info Tab */}
          <TabsContent value="basic">
            <Card className="border-none shadow-xl">
              <CardHeader>
                <CardTitle>Course Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="title">Course Title *</Label>
                    <Input
                      id="title"
                      value={course.title || ""}
                      onChange={(e) => handleCourseUpdate("title", e.target.value)}
                      placeholder="e.g., Advanced React & Next.js"
                    />
                  </div>

                  <div>
                    <Label htmlFor="category">Category *</Label>
                    <Select
                      value={course.category || ""}
                      onValueChange={(value) => handleCourseUpdate("category", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="web-development">Web Development</SelectItem>
                        <SelectItem value="mobile-development">Mobile Development</SelectItem>
                        <SelectItem value="data-science">Data Science</SelectItem>
                        <SelectItem value="design">Design</SelectItem>
                        <SelectItem value="business">Business</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={course.description || ""}
                    onChange={(e) => handleCourseUpdate("description", e.target.value)}
                    placeholder="Tell students what they'll learn and why they should enroll..."
                    className="min-h-[160px]"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <Label htmlFor="price">Price ($)</Label>
                    <Input
                      id="price"
                      type="number"
                      value={course.price || 0}
                      onChange={(e) => handleCourseUpdate("price", parseFloat(e.target.value) || 0)}
                      min="0"
                      step="0.01"
                    />
                  </div>

                  <div>
                    <Label htmlFor="level">Difficulty Level</Label>
                    <Select
                      value={course.level || ""}
                      onValueChange={(value) => handleCourseUpdate("level", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="language">Language</Label>
                    <Input
                      id="language"
                      value={course.language || "English"}
                      onChange={(e) => handleCourseUpdate("language", e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <Label>Course Thumbnail</Label>
                  <div className="flex flex-col sm:flex-row gap-4 mt-2">
                    <div className="flex-1">
                      <Input
                        value={course.thumbnail || ""}
                        onChange={(e) => handleCourseUpdate("thumbnail", e.target.value)}
                        placeholder="https://example.com/thumbnail.jpg"
                      />
                    </div>
                    <Button variant="outline" className="shrink-0">
                      <Upload className="mr-2 h-4 w-4" />
                      Upload New
                    </Button>
                  </div>
                  {course.thumbnail && (
                    <div className="mt-4">
                      <img
                        src={course.thumbnail}
                        alt="Course thumbnail"
                        className="max-w-xs rounded-lg shadow-md object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/placeholder-course.jpg";
                        }}
                      />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Curriculum Tab */}
          <TabsContent value="curriculum">
            <Card className="border-none shadow-xl">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Curriculum & Lessons</CardTitle>
                <Dialog open={showLessonDialog} onOpenChange={setShowLessonDialog}>
                  <DialogTrigger asChild>
                    <Button onClick={() => setEditingLesson(null)}>
                      <Plus className="mr-2 h-4 w-4" />
                      Add Lesson
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-3xl">
                    <DialogHeader>
                      <DialogTitle>{editingLesson ? "Edit Lesson" : "Add New Lesson"}</DialogTitle>
                    </DialogHeader>
                    <LessonForm
                      lesson={editingLesson}
                      onSave={handleLessonSave}
                      onCancel={() => {
                        setShowLessonDialog(false);
                        setEditingLesson(null);
                      }}
                    />
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                {lessons.length > 0 ? (
                  <div className="rounded-lg border overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-16">Order</TableHead>
                          <TableHead>Title</TableHead>
                          <TableHead>Duration</TableHead>
                          <TableHead>Video</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {lessons.map((lesson, index) => (
                          <TableRow
                            key={lesson.id}
                            className="hover:bg-gray-50 dark:hover:bg-slate-800/50"
                          >
                            <TableCell>
                              <div className="flex flex-col items-center gap-1">
                                <button
                                  onClick={() => moveLesson(index, "up")}
                                  disabled={index === 0}
                                  className="text-gray-400 hover:text-primary disabled:opacity-30"
                                >
                                  <ChevronUp className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => moveLesson(index, "down")}
                                  disabled={index === lessons.length - 1}
                                  className="text-gray-400 hover:text-primary disabled:opacity-30"
                                >
                                  <ChevronDown className="h-4 w-4" />
                                </button>
                              </div>
                            </TableCell>
                            <TableCell className="font-medium">{lesson.title}</TableCell>
                            <TableCell>
                              {lesson.duration
                                ? `${Math.floor(lesson.duration / 60)}:${(lesson.duration % 60)
                                    .toString()
                                    .padStart(2, "0")}`
                                : "-"}
                            </TableCell>
                            <TableCell>
                              {lesson.videoUrl ? (
                                <a
                                  href={lesson.videoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 hover:underline text-sm"
                                >
                                  View
                                </a>
                              ) : (
                                <span className="text-gray-500 dark:text-gray-400">No video</span>
                              )}
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => {
                                    setEditingLesson(lesson);
                                    setShowLessonDialog(true);
                                  }}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => handleLessonDelete(lesson.id)}
                                >
                                  <Trash2 className="h-4 w-4 text-red-500" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                ) : (
                  <div className="text-center py-16 bg-gray-50 dark:bg-slate-900 rounded-lg">
                    <div className="mx-auto w-20 h-20 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
                      <Plus className="h-10 w-10 text-gray-400 dark:text-gray-500" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">No lessons added yet</h3>
                    <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md mx-auto">
                      Start building your course by adding lessons with videos, descriptions, and
                      materials.
                    </p>
                    <Button onClick={() => setShowLessonDialog(true)}>
                      <Plus className="mr-2 h-4 w-4" />
                      Add Your First Lesson
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Visibility & Features</CardTitle>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="published" className="text-base">
                        Publish Course
                      </Label>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Make this course visible and enrollable for students
                      </p>
                    </div>
                    <Switch
                      id="published"
                      checked={course?.published || false}
                      onCheckedChange={(checked) => handleCourseUpdate("published", checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="featured" className="text-base">
                        Featured Course
                      </Label>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Show on homepage and featured sections
                      </p>
                    </div>
                    <Switch
                      id="featured"
                      checked={course?.featured || false}
                      onCheckedChange={(checked) => handleCourseUpdate("featured", checked)}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-red-600 dark:text-red-400">Danger Zone</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-6 border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 rounded-lg">
                    <h4 className="font-semibold text-red-800 dark:text-red-300 mb-3">
                      Delete This Course
                    </h4>
                    <p className="text-sm text-red-600 dark:text-red-400 mb-6">
                      This action is permanent. All lessons, enrollments, reviews, and earnings data
                      will be deleted.
                    </p>
                    <Button variant="destructive" onClick={handleCourseDelete} className="w-full">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Permanently Delete Course
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <Card>
              <CardHeader>
                <CardTitle>Course Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                  <div className="p-6 border rounded-lg bg-white dark:bg-slate-800 text-center">
                    <div className="text-3xl font-bold text-gray-900 dark:text-white">
                      {lessons.length * 15 || 0}
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                      Estimated Enrollments
                    </p>
                  </div>
                  <div className="p-6 border rounded-lg bg-white dark:bg-slate-800 text-center">
                    <div className="text-3xl font-bold text-gray-900 dark:text-white">
                      ${(course?.price || 0) * 20 || 0}
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                      Potential Revenue
                    </p>
                  </div>
                  <div className="p-6 border rounded-lg bg-white dark:bg-slate-800 text-center">
                    <div className="text-3xl font-bold text-gray-900 dark:text-white">N/A</div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Completion Rate</p>
                  </div>
                </div>

                <div className="text-center py-16 bg-gray-50 dark:bg-slate-900 rounded-lg">
                  <BarChart3 className="h-16 w-16 mx-auto text-gray-300 dark:text-gray-600 mb-6" />
                  <h3 className="text-xl font-semibold mb-3">Advanced Analytics Coming Soon</h3>
                  <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    Once students enroll and engage with your course, you'll see detailed stats here
                    — including completion rates, popular lessons, revenue trends, and student
                    feedback.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}

// Reusable Lesson Form Component
function LessonForm({ lesson, onSave, onCancel }: any) {
  const [formData, setFormData] = useState({
    title: lesson?.title || "",
    videoUrl: lesson?.videoUrl || "",
    duration: lesson?.duration || 0,
    description: lesson?.description || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.videoUrl || formData.duration <= 0) {
      toast.error("Please fill all required fields");
      return;
    }
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Label htmlFor="lesson-title">Lesson Title *</Label>
        <Input
          id="lesson-title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="e.g., Understanding React Hooks"
          required
        />
      </div>

      <div>
        <Label htmlFor="video-url">Video URL *</Label>
        <Input
          id="video-url"
          value={formData.videoUrl}
          onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
          placeholder="https://www.youtube.com/watch?v=..."
          required
        />
      </div>

      <div>
        <Label htmlFor="duration">Duration (minutes) *</Label>
        <Input
          id="duration"
          type="number"
          value={formData.duration}
          onChange={(e) => setFormData({ ...formData, duration: Number(e.target.value) || 0 })}
          min="1"
          required
        />
      </div>

      <div>
        <Label htmlFor="description">Lesson Description (optional)</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Summarize what students will learn in this lesson..."
          className="min-h-[140px]"
        />
      </div>

      <div className="flex justify-end gap-4 pt-6">
        <Button type="button" variant="outline" onClick={onCancel}>
          <X className="mr-2 h-4 w-4" />
          Cancel
        </Button>
        <Button type="submit">
          <Save className="mr-2 h-4 w-4" />
          {lesson ? "Update Lesson" : "Add Lesson"}
        </Button>
      </div>
    </form>
  );
}
```

## 📄 components\instructor\EditLessonForm.tsx
```tsx
// components/instructor/EditLessonForm.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { LessonVideoUpload } from "@/components/upload/LessonVideoUpload";
import { CourseMaterialUpload } from "@/components/upload/CourseMaterialUpload";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useAppDispatch } from "@/hooks/useAppSelector";
import { showSuccess, showError } from "@/features/ui/uiSlice";
import { Loader2 } from "lucide-react";

interface LessonData {
  id: string;
  title: string;
  description: string;
  order: number;
  duration: number;
  videoUrl: string;
  materials: Array<{ id: string; name: string; url: string; type: string }>;
  isPublished: boolean;
}

interface EditLessonFormProps {
  params: { courseId: string; lessonId: string };
}

export default function EditLessonForm({ params }: EditLessonFormProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { toast } = useToast();

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [lesson, setLesson] = useState<LessonData>({
    id: "",
    title: "",
    description: "",
    order: 0,
    duration: 0,
    videoUrl: "",
    materials: [],
    isPublished: false,
  });

  // Fetch lesson data
  useEffect(() => {
    const fetchLesson = async () => {
      try {
        const response = await fetch(`/api/courses/${params.courseId}/lessons/${params.lessonId}`);
        if (!response.ok) throw new Error("Failed to fetch lesson");
        const data = await response.json();
        setLesson(data);
      } catch (error) {
        dispatch(showError("Failed to load lesson data"));
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLesson();
  }, [params.courseId, params.lessonId, dispatch]);

  const handleVideoUpload = async (url: string) => {
    setLesson((prev) => ({ ...prev, videoUrl: url }));

    // Auto-save video URL
    try {
      await fetch(`/api/courses/${params.courseId}/lessons/${params.lessonId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ videoUrl: url }),
      });
      toast({ title: "Video updated", description: "Video URL saved successfully." });
    } catch (error) {
      console.error("Failed to save video URL:", error);
      dispatch(showError("Failed to save video URL"));
    }
  };

  const handleMaterialUpload = async (urls: string[], fileNames: string[]) => {
    const newMaterials = urls.map((url, index) => ({
      id: `material-${Date.now()}-${index}`,
      name: fileNames[index] || "Material",
      url,
      type: url.split(".").pop()?.toLowerCase() || "file",
    }));

    setLesson((prev) => ({
      ...prev,
      materials: [...prev.materials, ...newMaterials],
    }));

    // Save materials
    try {
      await fetch(`/api/courses/${params.courseId}/lessons/${params.lessonId}/materials`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ materials: newMaterials }),
      });
      toast({ title: "Materials uploaded", description: "New materials added successfully." });
    } catch (error) {
      console.error("Failed to save materials:", error);
      dispatch(showError("Failed to save materials"));
    }
  };

  const removeMaterial = async (materialId: string) => {
    setLesson((prev) => ({
      ...prev,
      materials: prev.materials.filter((m) => m.id !== materialId),
    }));

    // Delete from server
    try {
      await fetch(
        `/api/courses/${params.courseId}/lessons/${params.lessonId}/materials/${materialId}`,
        { method: "DELETE" },
      );
      toast({ title: "Material removed", description: "File deleted successfully." });
    } catch (error) {
      console.error("Failed to delete material:", error);
      dispatch(showError("Failed to delete material"));
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch(`/api/courses/${params.courseId}/lessons/${params.lessonId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: lesson.title,
          description: lesson.description,
          order: lesson.order,
          duration: lesson.duration,
        }),
      });

      if (!response.ok) throw new Error("Failed to save lesson");

      dispatch(showSuccess("Lesson saved successfully!"));
      toast({ title: "Success", description: "Lesson updated." });
    } catch (error) {
      dispatch(showError("Failed to save lesson"));
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-gray-600 dark:text-gray-400">Loading lesson editor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Edit Lesson</h1>
          <p className="text-muted-foreground mt-1">
            Update lesson content, video, materials, and settings
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => router.push(`/instructor/courses/${params.courseId}`)}
          >
            Back to Course
          </Button>
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Save Lesson"
            )}
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="content" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="video">Video</TabsTrigger>
          <TabsTrigger value="materials">Materials</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Content Tab */}
        <TabsContent value="content">
          <Card className="border-none shadow-lg">
            <CardContent className="pt-6 space-y-6">
              <div>
                <Label htmlFor="title">Lesson Title *</Label>
                <Input
                  id="title"
                  value={lesson.title}
                  onChange={(e) => setLesson((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter lesson title"
                  className="h-11"
                />
              </div>

              <div>
                <Label htmlFor="description">Lesson Description</Label>
                <Textarea
                  id="description"
                  value={lesson.description}
                  onChange={(e) =>
                    setLesson((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Describe what students will learn in this lesson..."
                  rows={6}
                  className="resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="order">Lesson Order</Label>
                  <Input
                    id="order"
                    type="number"
                    value={lesson.order}
                    onChange={(e) =>
                      setLesson((prev) => ({
                        ...prev,
                        order: parseInt(e.target.value) || 0,
                      }))
                    }
                    min="1"
                  />
                </div>
                <div>
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <Input
                    id="duration"
                    type="number"
                    value={lesson.duration}
                    onChange={(e) =>
                      setLesson((prev) => ({
                        ...prev,
                        duration: parseInt(e.target.value) || 0,
                      }))
                    }
                    min="0"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Video Tab */}
        <TabsContent value="video">
          <Card className="border-none shadow-lg">
            <CardContent className="pt-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Lesson Video</h3>
                <p className="text-sm text-muted-foreground">
                  Upload or update the video for this lesson. Max file size: 100MB
                </p>
              </div>

              <LessonVideoUpload
                onChange={handleVideoUpload}
                existingUrl={lesson.videoUrl}
              />

              {lesson.videoUrl && (
                <div className="mt-8">
                  <h4 className="font-medium mb-3">Video Preview</h4>
                  <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-inner">
                    <video
                      src={lesson.videoUrl}
                      controls
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Materials Tab */}
        <TabsContent value="materials">
          <Card className="border-none shadow-lg">
            <CardContent className="pt-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Course Materials</h3>
                <p className="text-sm text-muted-foreground">
                  Upload PDFs, slides, documents, or other resources for this lesson
                </p>
              </div>

              <CourseMaterialUpload
                courseId={params.courseId}
                lessonId={params.lessonId}
                onUploadComplete={(urls, fileNames) => handleMaterialUpload(urls, fileNames)}
              />

              {lesson.materials.length > 0 && (
                <div className="mt-10">
                  <h4 className="font-medium mb-4">Uploaded Materials ({lesson.materials.length})</h4>
                  <div className="space-y-4">
                    {lesson.materials.map((material) => (
                      <div
                        key={material.id}
                        className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
                      >
                        <div className="flex items-center gap-4 flex-1">
                          <div
                            className={`p-3 rounded-lg ${
                              material.type === "pdf"
                                ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                                : material.type.includes("doc")
                                ? "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                                : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400"
                            }`}
                          >
                            {material.type === "pdf"
                              ? "📄"
                              : material.type.includes("doc")
                              ? "📝"
                              : "📎"}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium line-clamp-1">{material.name}</p>
                            <a
                              href={material.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-primary hover:underline"
                            >
                              View / Download
                            </a>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/50"
                          onClick={() => removeMaterial(material.id)}
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings">
          <Card className="border-none shadow-lg">
            <CardContent className="pt-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-lg">Publish Status</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    {lesson.isPublished
                      ? "This lesson is published and visible to enrolled students"
                      : "This lesson is in draft mode (not visible to students)"}
                  </p>
                </div>
                <Button
                  variant={lesson.isPublished ? "destructive" : "default"}
                  size="lg"
                  onClick={() => {
                    setLesson((prev) => ({
                      ...prev,
                      isPublished: !prev.isPublished,
                    }));
                    // TODO: Call API to update publish status
                  }}
                >
                  {lesson.isPublished ? "Unpublish Lesson" : "Publish Lesson"}
                </Button>
              </div>

              <div className="border-t pt-6 mt-6">
                <h4 className="font-medium text-lg mb-4">Danger Zone</h4>
                <Button variant="destructive" size="sm">
                  Delete Lesson
                </Button>
                <p className="text-sm text-muted-foreground mt-2">
                  Deleting this lesson will remove it permanently. This action cannot be undone.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
```

## 📄 components\instructor\InstructorEarnings.tsx
```tsx
// components/instructor/InstructorEarnings.tsx
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Users, Percent, Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "../ui/button";

interface EarningsStats {
  totalEarnings: number;
  totalStudents: number;
}

export default function InstructorEarnings() {
  const [stats, setStats] = useState<EarningsStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchEarnings() {
      try {
        const response = await fetch("/api/instructor/earnings", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch earnings data");
        }

        const data = await response.json();
        setStats({
          totalEarnings: data.totalEarnings || 0,
          totalStudents: data.totalStudents || 0,
        });
      } catch (err: any) {
        setError(err.message || "Failed to load earnings data");
      } finally {
        setLoading(false);
      }
    }

    fetchEarnings();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-32 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Card className="border-destructive">
        <CardHeader>
          <CardTitle className="text-destructive">Error</CardTitle>
        </CardHeader>
        <CardContent>
          <p>{error}</p>
          <Button variant="outline" onClick={() => window.location.reload()}>
            Retry
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Total Earnings */}
      <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
          <DollarSign className="h-5 w-5 text-green-600" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-green-600">
            ${stats!.totalEarnings.toFixed(2)}
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Your 80% share of all paid enrollments
          </p>
        </CardContent>
      </Card>

      {/* Paid Students */}
      <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Paid Students</CardTitle>
          <Users className="h-5 w-5 text-blue-600" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{stats!.totalStudents}</div>
          <p className="text-sm text-muted-foreground mt-1">
            Total students who paid for your courses
          </p>
        </CardContent>
      </Card>

      {/* Revenue Split */}
      <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">Revenue Split</CardTitle>
          <Percent className="h-5 w-5 text-purple-600" />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">You (Instructor)</span>
            <span className="text-lg font-bold text-green-600">80%</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Platform</span>
            <span className="text-lg font-bold text-gray-600">20%</span>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            This is the current revenue share policy
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
```

## 📄 components\instructor\PricingStep.tsx
```tsx

```

## 📄 components\instructor\PublishStep.tsx
```tsx

```

## 📄 components\instructor\Testimonials.tsx
```tsx
// components/instructor/Testimonials.tsx
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Full-Stack Developer",
    avatar: "/avatars/sarah.jpg",
    rating: 5,
    text: "LearnHub completely transformed my career. The Next.js course was hands-down the best I've taken. Clear explanations, real-world projects, and responsive instructor support.",
  },
  {
    name: "Alex Kim",
    role: "AI Engineer",
    avatar: "/avatars/alex.jpg",
    rating: 5,
    text: "The AI Applications course with LangChain is gold. I went from zero to building production-ready AI apps in weeks. Worth every penny and more!",
  },
  {
    name: "Maria Rodriguez",
    role: "UI/UX Designer",
    avatar: "/avatars/maria.jpg",
    rating: 4,
    text: "Great platform with high-quality content. The TypeScript course helped me level up my skills significantly. Just wish there were more design-focused courses.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-gray-50 dark:bg-slate-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            What Our Students Say
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Join thousands of satisfied learners who transformed their careers with LearnHub LMS.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-slate-900 hover:shadow-xl transition-all duration-300"
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <Avatar className="h-14 w-14">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                  </div>
                </div>

                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5"
                      fill={i < testimonial.rating ? "#f59e0b" : "none"}
                      stroke={i < testimonial.rating ? "#f59e0b" : "#d1d5db"}
                    />
                  ))}
                </div>

                <p className="text-gray-700 dark:text-gray-300 italic">
                  "{testimonial.text}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
```

## 📄 components\layout\dashboard-layout.tsx
```tsx
// components/layout/dashboard-layout.tsx
"use client";

import { useState } from "react";
import {
  Menu,
  X,
  Home,
  BookOpen,
  Users,
  BarChart3,
  Settings,
  LogOut,
  Sun,
  Moon,
  Laptop,
} from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

const roleNav = {
  STUDENT: [
    { name: "Dashboard", href: "/dashboard/student", icon: Home },
    { name: "My Courses", href: "/dashboard/student", icon: BookOpen },
    { name: "Browse Courses", href: "/courses", icon: BarChart3 },
    { name: "Profile", href: "/profile", icon: Settings },
  ],
  INSTRUCTOR: [
    { name: "Dashboard", href: "/instructor", icon: Home },
    { name: "My Courses", href: "/instructor/courses", icon: BookOpen },
    { name: "Analytics", href: "/instructor/analytics", icon: BarChart3 },
    {
      name: "Create Course",
      href: "/instructor/courses/create",
      icon: Settings,
    },
    { name: "Profile", href: "/profile", icon: Users },
  ],
  ADMIN: [
    { name: "Dashboard", href: "/admin", icon: Home },
    { name: "Users", href: "/admin/users", icon: Users },
    { name: "Courses", href: "/admin/courses", icon: BookOpen },
    { name: "Analytics", href: "/admin/analytics", icon: BarChart3 },
    { name: "Settings", href: "/admin/settings", icon: Settings },
  ],
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!session?.user) return null;

  const navItems = roleNav[session.user.role as keyof typeof roleNav] || roleNav.STUDENT;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navbar */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <Link href="/dashboard" className="text-xl font-bold">
              LMS Platform
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() =>
                setTheme(theme === "dark" ? "light" : theme === "light" ? "system" : "dark")
              }
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={session.user.image || ""} />
                    <AvatarFallback>{session.user.name?.[0] || "U"}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">{session.user.name}</p>
                    <p className="text-xs text-muted-foreground">{session.user.email}</p>
                    <p className="text-xs font-semibold text-primary">{session.user.role}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile" className="cursor-pointer">
                    <Settings className="mr-2 h-4 w-4" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => signOut({ callbackUrl: "/" })}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-64 bg-card border-r transform transition-transform md:translate-x-0 md:static md:inset-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <nav className="mt-20 md:mt-8 px-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || pathname.startsWith(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                  }`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>

      {/* Footer */}
      <footer className="border-t bg-card py-6 mt-auto">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2026 LMS Platform. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
```

## 📄 components\layout\NotificationBell.tsx
```tsx
// components/layout/NotificationBell.tsx
"use client";

import { useState, useEffect } from "react";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { useSession } from "next-auth/react";
import Pusher from "pusher-js";
import { toast } from "sonner";

interface Notification {
  id: string;
  title: string;
  message: string;
  read: boolean;
  url?: string;
  createdAt: string;
}

export default function NotificationBell() {
  const { data: session } = useSession();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!session?.user?.id) return;

    // Initialize Pusher client
    const pusher = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY!, {
      cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
      forceTLS: true,
    });

    // Private channel per user
    const channelName = `private-user-${session.user.id}`;
    const channel = pusher.subscribe(channelName);

    // Listen for new notifications
    channel.bind("new-notification", (data: Notification) => {
      setNotifications((prev) => [data, ...prev]);
      setUnreadCount((prev) => prev + 1);
      toast.info(data.title, { description: data.message });
    });

    // Fetch existing notifications on load
    fetch(`/api/notifications?userId=${session.user.id}`)
      .then((res) => res.json())
      .then((data) => {
        setNotifications(data.notifications || []);
        setUnreadCount(data.unreadCount || 0);
      })
      .catch(console.error);

    // Cleanup
    return () => {
      channel.unbind_all();
      pusher.unsubscribe(channelName);
      pusher.disconnect();
    };
  }, [session?.user?.id]);

  const markRead = async (id: string) => {
    try {
      await fetch(`/api/notifications/${id}/read`, { method: "PATCH" });
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch (err) {
      console.error("Failed to mark read:", err);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
              {unreadCount > 99 ? "99+" : unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-80 max-h-96 overflow-y-auto">
        <div className="p-4 border-b">
          <h4 className="font-semibold">Notifications</h4>
        </div>

        {notifications.length === 0 ? (
          <div className="p-4 text-center text-muted-foreground">
            No notifications yet
          </div>
        ) : (
          notifications.map((notif) => (
            <DropdownMenuItem
              key={notif.id}
              className={`p-4 cursor-pointer ${notif.read ? "opacity-60" : ""}`}
              onClick={() => {
                if (!notif.read) markRead(notif.id);
                if (notif.url) window.location.href = notif.url;
              }}
            >
              <div className="flex gap-3 w-full">
                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${notif.read ? "bg-gray-400" : "bg-blue-600"}`} />
                <div className="flex-1 min-w-0">
                  <p className="truncate font-medium">{notif.title}</p>
                  <p className="text-sm text-muted-foreground truncate">{notif.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(notif.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>
            </DropdownMenuItem>
          ))
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```

## 📄 components\layout\sidebar.tsx
```tsx
// components/layout/sidebar.tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  Settings,
  GraduationCap,
  BarChart,
  Video,
} from "lucide-react";
import { useSession } from "next-auth/react";

const studentNav = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Browse Courses", href: "/courses", icon: BookOpen },
  { name: "My Courses", href: "/my-courses", icon: GraduationCap },
];

const instructorNav = [
  { name: "Dashboard", href: "/instructor", icon: LayoutDashboard },
  { name: "My Courses", href: "/instructor/courses", icon: BookOpen },
  { name: "Create Course", href: "/instructor/courses/new", icon: Video },
  { name: "Analytics", href: "/instructor/analytics", icon: BarChart },
];

const adminNav = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Users", href: "/admin/users", icon: Users },
  { name: "Courses", href: "/admin/courses", icon: BookOpen },
  { name: "Analytics", href: "/admin/analytics", icon: BarChart },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const getNavItems = () => {
    if (!session?.user?.role) return studentNav;

    switch (session.user.role) {
      case "INSTRUCTOR":
        return instructorNav;
      case "ADMIN":
        return adminNav;
      default:
        return studentNav;
    }
  };

  return (
    <aside className="w-64 border-r bg-background">
      <div className="p-6">
        <h2 className="text-lg font-semibold">LMS Platform</h2>
      </div>
      <nav className="space-y-1 p-4">
        {getNavItems().map((item) => (
          <Link key={item.href} href={item.href}>
            <Button
              variant={pathname === item.href ? "secondary" : "ghost"}
              className="w-full justify-start"
            >
              <item.icon className="mr-2 h-4 w-4" />
              {item.name}
            </Button>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
```

## 📄 components\learn\LearningLayout.tsx
```tsx
// components/learn/LearningLayout.tsx
"use client";

import { useState } from "react";
import { Sidebar } from "../dashboard/Sidebar";
import { LessonPlayer } from "./LessonPlayer";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import {ErrorBoundary} from "@/components/ErrorBoundary";
import type { Course, Enrollment, Lesson, Progress } from "@prisma/client";

interface Props {
  course: Course & { lessons: Lesson[] };
  enrollment: Enrollment;
  currentLesson: Lesson;
  userProgress: Pick<Progress, "lessonId" | "completed" | "watchedTime">[];
  userId: string;
  children?: React.ReactNode;
}

export default function LearningLayout({
  course,
  enrollment,
  currentLesson,
  userProgress,
  userId,
  children,
}: Props) {
  const [currentLessonId, setCurrentLessonId] = useState<string>(currentLesson.id);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-80 border-r bg-card">
        <Sidebar
          course={course}
          currentLessonId={currentLessonId}
          setCurrentLessonId={setCurrentLessonId}
          userProgress={userProgress}
          enrollment={enrollment}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Mobile Menu */}
        <div className="lg:hidden border-b p-4 flex items-center justify-between bg-card">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-80">
              <Sidebar
                course={course}
                currentLessonId={currentLessonId}
                setCurrentLessonId={setCurrentLessonId}
                userProgress={userProgress}
                enrollment={enrollment}
              />
            </SheetContent>
          </Sheet>

          <div className="text-sm font-medium">
            {course.title} • {enrollment.progress?.toFixed(0) || 0}% complete
          </div>
        </div>

        {/* Player Area */}
        <div className="flex-1 overflow-y-auto">
          {currentLesson ? (
            <ErrorBoundary>
            <LessonPlayer
              lesson={currentLesson} // ← includes quizzes
              courseId={course.id}
              userId={userId}
              enrollment={enrollment}
              nextLesson={course.lessons.find((l: any) => l.order > currentLesson.order)}
              prevLesson={course.lessons.find((l: any) => l.order < currentLesson.order)}
            />
            </ErrorBoundary>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              Select a lesson to begin
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
```

## 📄 components\learn\LessonPlayer.tsx
```tsx
// "use client";

// import { useEffect, useRef, useState } from "react";
// import ReactPlayer from "react-player";
// import { Button } from "@/components/ui/button";
// import { Checkbox } from "@/components/ui/checkbox";
// import { toast } from "sonner";
// import { ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import { Label } from "@/components/ui/label";

// interface Props {
//   lesson: any; // Now has lesson.quizzes with questions
//   courseId: string;
//   userId: string;
//   enrollment: any;
//   nextLesson?: any;
//   prevLesson?: any;
// }

// export function LessonPlayer({
//   lesson,
//   courseId,
//   userId,
//   enrollment,
//   nextLesson,
//   prevLesson,
// }: Props) {
//   const playerRef = useRef<ReactPlayer>(null);
//   const [playedSeconds, setPlayedSeconds] = useState(0);
//   const [isCompleted, setIsCompleted] = useState(enrollment.completedLessons.includes(lesson.id));

//   // Auto-save watched time
//   useEffect(() => {
//     const interval = setInterval(async () => {
//       if (playedSeconds > 10) {
//         try {
//           await fetch("/api/enrollments/progress", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({
//               courseId,
//               lessonId: lesson.id,
//               watchedTime: Math.floor(playedSeconds),
//               userId,
//             }),
//           });
//         } catch {}
//       }
//     }, 15000);

//     return () => clearInterval(interval);
//   }, [playedSeconds, courseId, lesson.id, userId]);

//   const markComplete = async () => {
//     try {
//       const res = await fetch("/api/enrollments/progress", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           courseId,
//           lessonId: lesson.id,
//           completed: true,
//           userId,
//         }),
//       });

//       if (res.ok) {
//         setIsCompleted(true);
//         toast.success("Lesson marked as complete!");

//         // Check if this was the last lesson → trigger certificate
//         const newProgress = enrollment.progress + (100 / enrollment.course.lessons.length);
//         if (newProgress >= 99.9) {
//           const certRes = await fetch("/api/certificate/generate", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ courseId }),
//           });

//           if (certRes.ok) {
//             const { url } = await certRes.json();
//             toast.success("Congratulations! Course completed! Certificate ready", {
//               action: {
//                 label: "Download Certificate",
//                 onClick: () => window.open(url, "_blank"),
//               },
//             });
//           }
//         }
//       } else {
//         toast.error("Failed to mark complete");
//       }
//     } catch {
//       toast.error("Network error");
//     }
//   };

//   return (
//     <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-8">
//       {/* Video Player */}
//       <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-2xl">
//         <ReactPlayer
//           ref={playerRef}
//           url={lesson.videoUrl}
//           width="100%"
//           height="100%"
//           controls
//           light={true}
//           onProgress={(state) => {
//             setPlayedSeconds(state.playedSeconds);
//           }}
//           config={{
//             file: {
//               attributes: {
//                 controlsList: "nodownload",
//               },
//             },
//           }}
//           pip={false}
//           stopOnUnmount={true}
//         />
//       </div>

//       {/* Title + Navigation */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <h1 className="text-2xl md:text-3xl font-bold">{lesson.title}</h1>

//         <div className="flex gap-3 w-full sm:w-auto">
//           <Button
//             variant="outline"
//             disabled={!prevLesson}
//             onClick={() => prevLesson && (window.location.href = `/learn/${courseId}?lesson=${prevLesson.id}`)}
//           >
//             <ChevronLeft className="mr-2 h-4 w-4" /> Previous
//           </Button>

//           <Button
//             disabled={!nextLesson}
//             onClick={() => nextLesson && (window.location.href = `/learn/${courseId}?lesson=${nextLesson.id}`)}
//           >
//             Next <ChevronRight className="ml-2 h-4 w-4" />
//           </Button>
//         </div>
//       </div>

//       {/* Description */}
//       {lesson.description && (
//         <div className="prose dark:prose-invert max-w-none">
//           {lesson.description}
//         </div>
//       )}

//       {/* Mark Complete */}
//       <div className="flex items-center gap-4 p-4 bg-card rounded-lg border">
//         <Checkbox
//           id="complete"
//           checked={isCompleted}
//           onCheckedChange={markComplete}
//           disabled={isCompleted}
//         />
//         <label htmlFor="complete" className="text-lg font-medium cursor-pointer select-none">
//           {isCompleted ? (
//             <span className="flex items-center gap-2 text-green-600">
//               <CheckCircle2 className="h-5 w-5" /> Lesson Completed
//             </span>
//           ) : (
//             "Mark as Complete"
//           )}
//         </label>
//       </div>

//       {/* Quiz Section */}
//       {lesson.quizzes?.length > 0 && (
//         <Card className="border-2">
//           <CardHeader>
//             <CardTitle className="text-xl">Lesson Quiz</CardTitle>
//           </CardHeader>
//           <CardContent className="space-y-8">
//             {lesson.quizzes.map((quiz: any) => (
//               <div key={quiz.id} className="space-y-6">
//                 {quiz.title && <h4 className="font-semibold text-lg">{quiz.title}</h4>}

//                 {quiz.questions.map((q: any, idx: number) => (
//                   <div key={q.id} className="space-y-3">
//                     <p className="font-medium">
//                       {idx + 1}. {q.questionText}
//                     </p>

//                     <RadioGroup disabled={isCompleted}>
//                       {q.options.map((opt: string, optIdx: number) => (
//                         <div key={optIdx} className="flex items-center space-x-2">
//                           <RadioGroupItem
//                             value={optIdx.toString()}
//                             id={`q${q.id}-opt${optIdx}`}
//                           />
//                           <Label htmlFor={`q${q.id}-opt${optIdx}`}>
//                             {opt}
//                             {q.correctIndex === optIdx && isCompleted && (
//                               <CheckCircle2 className="inline ml-2 h-4 w-4 text-green-600" />
//                             )}
//                           </Label>
//                         </div>
//                       ))}
//                     </RadioGroup>

//                     {isCompleted && (
//                       <p className="text-sm text-muted-foreground">
//                         Correct answer: {q.options[q.correctIndex]}
//                         {q.explanation && ` - ${q.explanation}`}
//                       </p>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             ))}
//           </CardContent>
//         </Card>
//       )}
//     </div>
//   );
// }

// components/learn/LessonPlayer.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import ReactPlayer from "react-player";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { ChevronLeft, ChevronRight, CheckCircle2, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface Props {
  lesson: any; // Now has lesson.quizzes with questions
  courseId: string;
  userId: string;
  enrollment: any;
  nextLesson?: any;
  prevLesson?: any;
}

export function LessonPlayer({
  lesson,
  courseId,
  userId,
  enrollment,
  nextLesson,
  prevLesson,
}: Props) {
  const playerRef = useRef<ReactPlayer>(null);
  const [playedSeconds, setPlayedSeconds] = useState(0);
  const [isCompleted, setIsCompleted] = useState(enrollment.completedLessons.includes(lesson.id));

  // Auto-save watched time every 15s
  useEffect(() => {
    const interval = setInterval(async () => {
      if (playedSeconds > 10) {
        try {
          await fetch("/api/enrollments/progress", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              courseId,
              lessonId: lesson.id,
              watchedTime: Math.floor(playedSeconds),
              userId,
            }),
          });
        } catch {}
      }
    }, 15000);

    return () => clearInterval(interval);
  }, [playedSeconds, courseId, lesson.id, userId]);

  const markComplete = async () => {
    try {
      const res = await fetch("/api/enrollments/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseId,
          lessonId: lesson.id,
          completed: true,
          userId,
        }),
      });

      if (res.ok) {
        setIsCompleted(true);
        toast.success("Lesson marked as complete!");

        // Check if course is now 100% complete
        const newProgress = enrollment.progress + (100 / enrollment.course.lessons.length);
        if (newProgress >= 99.9) {
          const certRes = await fetch("/api/certificate/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ courseId }),
          });

          if (certRes.ok) {
            const { url } = await certRes.json();
            toast.success("Course completed! Certificate ready", {
              action: {
                label: "Download Now",
                onClick: () => window.open(url, "_blank"),
              },
            });
          } else {
            toast.error("Failed to generate certificate");
          }
        }
      } else {
        toast.error("Failed to mark complete");
      }
    } catch {
      toast.error("Network error");
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-8">
      {/* Video Player */}
      <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-2xl">
        <ReactPlayer
          ref={playerRef}
          url={lesson.videoUrl}
          width="100%"
          height="100%"
          controls
          light={true}
          onProgress={(state) => setPlayedSeconds(state.playedSeconds)}
          config={{
            file: {
              attributes: {
                controlsList: "nodownload",
              },
            },
          }}
          pip={false}
          stopOnUnmount={true}
        />
      </div>

      {/* Title & Navigation */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl md:text-3xl font-bold">{lesson.title}</h1>

        <div className="flex gap-3 w-full sm:w-auto">
          <Button
            variant="outline"
            disabled={!prevLesson}
            onClick={() => prevLesson && (window.location.href = `/learn/${courseId}?lesson=${prevLesson.id}`)}
          >
            <ChevronLeft className="mr-2 h-4 w-4" /> Previous
          </Button>

          <Button
            disabled={!nextLesson}
            onClick={() => nextLesson && (window.location.href = `/learn/${courseId}?lesson=${nextLesson.id}`)}
          >
            Next <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Description */}
      {lesson.description && (
        <div className="prose dark:prose-invert max-w-none">
          {lesson.description}
        </div>
      )}

      {/* Mark Complete */}
      <div className="flex items-center gap-4 p-4 bg-card rounded-lg border">
        <Checkbox
          id="complete"
          checked={isCompleted}
          onCheckedChange={markComplete}
          disabled={isCompleted}
        />
        <label htmlFor="complete" className="text-lg font-medium cursor-pointer select-none">
          {isCompleted ? (
            <span className="flex items-center gap-2 text-green-600">
              <CheckCircle2 className="h-5 w-5" /> Lesson Completed
            </span>
          ) : (
            "Mark as Complete"
          )}
        </label>
      </div>

      {/* Quiz Section */}
      {lesson.quizzes?.length > 0 && (
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-xl">Lesson Quiz</CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            {lesson.quizzes.map((quiz: any) => (
              <div key={quiz.id} className="space-y-6">
                {quiz.title && <h4 className="font-semibold text-lg">{quiz.title}</h4>}

                {quiz.questions.map((q: any, idx: number) => (
                  <div key={q.id} className="space-y-3">
                    <p className="font-medium">
                      {idx + 1}. {q.questionText}
                    </p>

                    <RadioGroup disabled={isCompleted}>
                      {q.options.map((opt: string, optIdx: number) => (
                        <div key={optIdx} className="flex items-center space-x-2">
                          <RadioGroupItem
                            value={optIdx.toString()}
                            id={`q${q.id}-opt${optIdx}`}
                          />
                          <Label htmlFor={`q${q.id}-opt${optIdx}`}>
                            {opt}
                            {q.correctIndex === optIdx && isCompleted && (
                              <CheckCircle2 className="inline ml-2 h-4 w-4 text-green-600" />
                            )}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>

                    {isCompleted && (
                      <p className="text-sm text-muted-foreground">
                        Correct answer: {q.options[q.correctIndex]}
                        {q.explanation && ` - ${q.explanation}`}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
```

## 📄 components\learn\ProgressBar.tsx
```tsx

```

## 📄 components\learn\QuizComponent.tsx
```tsx

```

## 📄 components\notifications\NotificationBell.tsx
```tsx
// components/notifications/NotificationBell.tsx
"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { Bell, CheckCircle, AlertCircle, Mail, BookOpen, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Pusher from "pusher-js";
import { formatDistanceToNow } from "date-fns";

interface Notification {
  id: string;
  userId: string;
  type: string;
  title: string;
  message: string;
  data?: any;
  read: boolean;
  url?: string;
  createdAt: string;
}

export default function NotificationBell() {
  const { data: session } = useSession();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch initial notifications
  useEffect(() => {
    if (!session?.user?.id) return;

    const fetchNotifications = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/notifications?userId=${session.user.id}`, {
          credentials: "include", // ensure session cookies are sent
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();

        if (data.notifications) {
          setNotifications(data.notifications);
          setUnreadCount(data.unreadCount || data.notifications.filter((n: Notification) => !n.read).length);
        }
      } catch (err) {
        console.error("Failed to fetch notifications:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();

    const interval = setInterval(fetchNotifications, 60000);
    return () => clearInterval(interval);
  }, [session?.user?.id]);

  // Real-time Pusher
  useEffect(() => {
    if (!session?.user?.id) return;

    const pusher = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY!, {
      cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
      forceTLS: true,
      authEndpoint: "/api/pusher/auth",
    });

    const channelName = `private-user-${session.user.id}`;
    const channel = pusher.subscribe(channelName);

    channel.bind("new-notification", (data: Notification) => {
      setNotifications((prev) => [data, ...prev]);
      setUnreadCount((prev) => prev + 1);
    });

    return () => {
      channel.unbind_all();
      pusher.unsubscribe(channelName);
      pusher.disconnect();
    };
  }, [session?.user?.id]);

  const markAsRead = async (id: string) => {
    try {
      await fetch(`/api/notifications/${id}/read`, { method: "PATCH", credentials: "include" });
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch (err) {
      console.error("Failed to mark as read:", err);
    }
  };

  const markAllAsRead = async () => {
    try {
      await fetch(`/api/notifications/read-all`, { method: "PATCH", credentials: "include" });
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      setUnreadCount(0);
    } catch (err) {
      console.error("Failed to mark all as read:", err);
    }
  };

  const getIcon = (type: string) => {
    switch (type.toUpperCase()) {
      case "ENROLLMENT":
        return <BookOpen className="h-5 w-5 text-green-500" />;
      case "MESSAGE":
        return <MessageSquare className="h-5 w-5 text-blue-500" />;
      case "CERTIFICATE":
        return <CheckCircle className="h-5 w-5 text-purple-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge variant="destructive" className="absolute -top-1 -right-1 px-1.5 py-0.5 text-[10px] min-w-[1.25rem] h-5 flex items-center justify-center">
              {unreadCount > 99 ? "99+" : unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-80 sm:w-96 p-0">
        <div className="p-4 border-b flex justify-between items-center">
          <h4 className="font-semibold">Notifications</h4>
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" onClick={markAllAsRead}>
              Mark all as read
            </Button>
          )}
        </div>

        <ScrollArea className="h-[400px]">
          {loading ? (
            <div className="p-8 text-center text-muted-foreground">Loading...</div>
          ) : notifications.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              No notifications yet
            </div>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 border-b last:border-b-0 hover:bg-muted/50 transition-colors cursor-pointer ${
                  !notification.read ? "bg-muted/30" : ""
                }`}
                onClick={() => {
                  if (!notification.read) markAsRead(notification.id);
                  if (notification.url) window.open(notification.url, "_blank");
                }}
              >
                <div className="flex gap-3">
                  <div className="mt-1">{getIcon(notification.type)}</div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{notification.title}</p>
                    <p className="text-sm text-muted-foreground">{notification.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
                    </p>
                  </div>
                  {!notification.read && (
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  )}
                </div>
              </div>
            ))
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}
```

## 📄 components\payment\PaymentSuccessContent.tsx
```tsx
// components/payment/PaymentSuccessContent.tsx
"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { useAppDispatch } from "@/hooks/useAppSelector"; // adjust import path if needed
import { showSuccess, showError } from "@/features/ui/uiSlice";
import Link from "next/link";

export default function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("");
  const [courseId, setCourseId] = useState<string | null>(null);

  useEffect(() => {
    const sessionId = searchParams.get("session_id");
    const courseIdFromParams = searchParams.get("courseId");

    if (!sessionId) {
      setStatus("error");
      setMessage("No payment session found. Please try again or contact support.");
      dispatch(showError("Invalid payment session"));
      return;
    }

    if (courseIdFromParams) {
      setCourseId(courseIdFromParams);
    }

    // Optional: Verify payment status from your backend
    const verifyPayment = async () => {
      try {
        const res = await fetch(`/api/stripe/verify-payment?session_id=${sessionId}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data.error || "Payment verification failed");
        }

        setStatus("success");
        setMessage(data.message || "Your payment was successful! You are now enrolled in the course.");
        dispatch(showSuccess("Payment successful!"));

        // Optional: Redirect to course after 5 seconds
        setTimeout(() => {
          if (courseIdFromParams) {
            router.push(`/learn/${courseIdFromParams}`);
          }
        }, 5000);
      } catch (err: any) {
        console.error(err);
        setStatus("error");
        setMessage(err.message || "Something went wrong while verifying your payment.");
        dispatch(showError(err.message || "Payment verification failed"));
      }
    };

    verifyPayment();
  }, [searchParams, router, dispatch]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-lg border-2 shadow-xl">
        <CardHeader className="text-center pb-2">
          {status === "loading" && (
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <CardTitle className="text-2xl">Verifying your payment...</CardTitle>
              <CardDescription>Please wait a moment</CardDescription>
            </div>
          )}

          {status === "success" && (
            <div className="flex flex-col items-center gap-4">
              <CheckCircle2 className="h-16 w-16 text-green-500" />
              <CardTitle className="text-3xl font-bold text-green-600">Payment Successful!</CardTitle>
            </div>
          )}

          {status === "error" && (
            <div className="flex flex-col items-center gap-4">
              <AlertCircle className="h-16 w-16 text-red-500" />
              <CardTitle className="text-3xl font-bold text-red-600">Payment Issue</CardTitle>
            </div>
          )}
        </CardHeader>

        <CardContent className="text-center space-y-6">
          {status === "loading" && (
            <p className="text-muted-foreground">
              We are confirming your payment and enrolling you in the course.
              <br />
              This should only take a few seconds...
            </p>
          )}

          {status === "success" && (
            <>
              <p className="text-lg font-medium">{message}</p>
              {courseId && (
                <div className="pt-4">
                  <p className="text-muted-foreground mb-4">
                    Redirecting you to the course in a few seconds...
                  </p>
                  <Button asChild size="lg" className="w-full sm:w-auto">
                    <Link href={`/learn/${courseId}`}>
                      Go to Course Now
                    </Link>
                  </Button>
                </div>
              )}
            </>
          )}

          {status === "error" && (
            <>
              <p className="text-lg text-muted-foreground">{message}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button variant="outline" asChild>
                  <Link href="/courses">Browse Courses</Link>
                </Button>
                <Button variant="default" asChild>
                  <Link href="/support">Contact Support</Link>
                </Button>
              </div>
            </>
          )}
        </CardContent>

        <CardFooter className="flex justify-center border-t pt-6 text-sm text-muted-foreground">
          Thank you for choosing LearnHub LMS
        </CardFooter>
      </Card>
    </div>
  );
}
```

## 📄 components\providers\store-provider.tsx
```tsx
// components/providers/store-provider.tsx
"use client";

import { useRef } from "react";
import { Provider } from "react-redux";
import { store } from "@/store/store";
import { PersistGate } from "redux-persist/integration/react";
import { persistStore } from "redux-persist";

export const persistor = persistStore(store);

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      {/* Uncomment if using redux-persist */}
      {/* <PersistGate loading={null} persistor={persistor}> */}
      {children}
      {/* </PersistGate> */}
    </Provider>
  );
}
```

## 📄 components\theme-provider.tsx
```tsx
// components/theme-provider.tsx - FIXED
"use client";
import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { type ThemeProviderProps } from "next-themes"; // Import from main module

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
```

## 📄 components\theme-toggle.tsx
```tsx
// components/theme-toggle.tsx
"use client";
import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
    >
      <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
```

## 📄 components\ui\alert.tsx
```tsx
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const alertVariants = cva(
  "relative w-full rounded-lg border px-4 py-3 text-sm grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        destructive:
          "text-destructive bg-card [&>svg]:text-current *:data-[slot=alert-description]:text-destructive/90",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  );
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn("col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight", className)}
      {...props}
    />
  );
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-muted-foreground col-start-2 grid justify-items-start gap-1 text-sm [&_p]:leading-relaxed",
        className,
      )}
      {...props}
    />
  );
}

export { Alert, AlertTitle, AlertDescription };
```

## 📄 components\ui\avatar.tsx
```tsx
"use client";

import * as React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";

import { cn } from "@/lib/utils";

function Avatar({ className, ...props }: React.ComponentProps<typeof AvatarPrimitive.Root>) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn("relative flex size-8 shrink-0 overflow-hidden rounded-full", className)}
      {...props}
    />
  );
}

function AvatarImage({ className, ...props }: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("aspect-square size-full", className)}
      {...props}
    />
  );
}

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn("bg-muted flex size-full items-center justify-center rounded-full", className)}
      {...props}
    />
  );
}

export { Avatar, AvatarImage, AvatarFallback };
```

## 📄 components\ui\badge.tsx
```tsx
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive:
          "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span";

  return (
    <Comp data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
```

## 📄 components\ui\button.tsx
```tsx
// components/ui/button.tsx
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
```

## 📄 components\ui\card.tsx
```tsx
import * as React from "react";

import { cn } from "@/lib/utils";

function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "rounded-lg border bg-card text-card-foreground shadow-sm dark:bg-slate-800 dark:border-slate-700",
        className,
      )}
      {...props}
    />
  );
}
Card.displayName = "Card";


function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className,
      )}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("leading-none font-semibold", className)}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("px-6", className)} {...props} />;
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center px-6 [.border-t]:pt-6", className)}
      {...props}
    />
  );
}

export { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent };
```

## 📄 components\ui\checkbox.tsx
```tsx
"use client"

import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer border-input dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none"
      >
        <CheckIcon className="size-3.5" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
```

## 📄 components\ui\dialog.tsx
```tsx
"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { XIcon } from "lucide-react";

import { cn } from "@/lib/utils";

function Dialog({ ...props }: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

function DialogTrigger({ ...props }: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogPortal({ ...props }: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

function DialogClose({ ...props }: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className,
      )}
      {...props}
    />
  );
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  showCloseButton?: boolean;
}) {
  return (
    <DialogPortal data-slot="dialog-portal">
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        className={cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 outline-none sm:max-w-lg",
          className,
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            className="ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
          >
            <XIcon />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2 text-center sm:text-left", className)}
      {...props}
    />
  );
}

function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    />
  );
}

function DialogTitle({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-lg leading-none font-semibold", className)}
      {...props}
    />
  );
}

function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
```

## 📄 components\ui\dropdown-menu.tsx
```tsx
"use client";

import * as React from "react";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react";

import { cn } from "@/lib/utils";

function DropdownMenu({ ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  return <DropdownMenuPrimitive.Root data-slot="dropdown-menu" {...props} />;
}

function DropdownMenuPortal({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Portal>) {
  return <DropdownMenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />;
}

function DropdownMenuTrigger({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>) {
  return <DropdownMenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />;
}

function DropdownMenuContent({
  className,
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        className={cn(
          "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--radix-dropdown-menu-content-available-height) min-w-32 origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md",
          className,
        )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  );
}

function DropdownMenuGroup({ ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Group>) {
  return <DropdownMenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />;
}

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean;
  variant?: "default" | "destructive";
}) {
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive `data-[variant=destructive]:*:[svg]:text-destructive!` [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-disabled:pointer-events-none data-inset:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem>) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      checked={checked}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        <DropdownMenuPrimitive.ItemIndicator>
          <CheckIcon className="size-4" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  );
}

function DropdownMenuRadioGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>) {
  return <DropdownMenuPrimitive.RadioGroup data-slot="dropdown-menu-radio-group" {...props} />;
}

function DropdownMenuRadioItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem>) {
  return (
    <DropdownMenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        <DropdownMenuPrimitive.ItemIndicator>
          <CircleIcon className="size-2 fill-current" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  );
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label> & {
  inset?: boolean;
}) {
  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn("px-2 py-1.5 text-sm font-medium data-inset:pl-8", className)}
      {...props}
    />
  );
}

function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn("bg-border -mx-1 my-1 h-px", className)}
      {...props}
    />
  );
}

function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn("text-muted-foreground ml-auto text-xs tracking-widest", className)}
      {...props}
    />
  );
}

function DropdownMenuSub({ ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Sub>) {
  return <DropdownMenuPrimitive.Sub data-slot="dropdown-menu-sub" {...props} />;
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & {
  inset?: boolean;
}) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        "focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-inset:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto size-4" />
    </DropdownMenuPrimitive.SubTrigger>
  );
}

function DropdownMenuSubContent({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>) {
  return (
    <DropdownMenuPrimitive.SubContent
      data-slot="dropdown-menu-sub-content"
      className={cn(
        "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-32 origin-(--radix-dropdown-menu-content-transform-origin) overflow-hidden rounded-md border p-1 shadow-lg",
        className,
      )}
      {...props}
    />
  );
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
};
```

## 📄 components\ui\form.tsx
```tsx
"use client";

import * as React from "react";
import type * as LabelPrimitive from "@radix-ui/react-label";
import { Slot } from "@radix-ui/react-slot";
import {
  Controller,
  FormProvider,
  useFormContext,
  useFormState,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";

const Form = FormProvider;

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
  name: TName;
};

const FormFieldContext = React.createContext<FormFieldContextValue>({} as FormFieldContextValue);

const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  ...props
}: ControllerProps<TFieldValues, TName>) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  );
};

const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext);
  const itemContext = React.useContext(FormItemContext);
  const { getFieldState } = useFormContext();
  const formState = useFormState({ name: fieldContext.name });
  const fieldState = getFieldState(fieldContext.name, formState);

  if (!fieldContext) {
    throw new Error("useFormField should be used within <FormField>");
  }

  const { id } = itemContext;

  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState,
  };
};

type FormItemContextValue = {
  id: string;
};

const FormItemContext = React.createContext<FormItemContextValue>({} as FormItemContextValue);

function FormItem({ className, ...props }: React.ComponentProps<"div">) {
  const id = React.useId();

  return (
    <FormItemContext.Provider value={{ id }}>
      <div data-slot="form-item" className={cn("grid gap-2", className)} {...props} />
    </FormItemContext.Provider>
  );
}

function FormLabel({ className, ...props }: React.ComponentProps<typeof LabelPrimitive.Root>) {
  const { error, formItemId } = useFormField();

  return (
    <Label
      data-slot="form-label"
      data-error={!!error}
      className={cn("data-[error=true]:text-destructive", className)}
      htmlFor={formItemId}
      {...props}
    />
  );
}

function FormControl({ ...props }: React.ComponentProps<typeof Slot>) {
  const { error, formItemId, formDescriptionId, formMessageId } = useFormField();

  return (
    <Slot
      data-slot="form-control"
      id={formItemId}
      aria-describedby={!error ? `${formDescriptionId}` : `${formDescriptionId} ${formMessageId}`}
      aria-invalid={!!error}
      {...props}
    />
  );
}

function FormDescription({ className, ...props }: React.ComponentProps<"p">) {
  const { formDescriptionId } = useFormField();

  return (
    <p
      data-slot="form-description"
      id={formDescriptionId}
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

function FormMessage({ className, ...props }: React.ComponentProps<"p">) {
  const { error, formMessageId } = useFormField();
  const body = error ? String(error?.message ?? "") : props.children;

  if (!body) {
    return null;
  }

  return (
    <p
      data-slot="form-message"
      id={formMessageId}
      className={cn("text-destructive text-sm", className)}
      {...props}
    >
      {body}
    </p>
  );
}

export {
  useFormField,
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  FormField,
};
```

## 📄 components\ui\icons.tsx
```tsx
// components/ui/icons.tsx
import {
  ArrowRight,
  CheckCircle,
  Circle,
  CircleHelp,
  Github,
  Info,
  Laptop,
  Loader2,
  Moon,
  Sun,
  User,
  X,
  XCircle,
  RefreshCw,
  Upload,
} from "lucide-react";

import { cn } from "@/lib/utils";

// Custom Google SVG (since Lucide doesn't have branded logos)
const Google = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
);

export const Icons = {
  spinner: Loader2, // Best for loading (built-in animation)
  google: Google,
  github: Github,
  x: X, // Modern X (formerly Twitter)
  sun: Sun,
  moon: Moon,
  laptop: Laptop,
  user: User,
  arrowRight: ArrowRight,
  check: CheckCircle,
  close: XCircle,
  info: Info,
  warning: CircleHelp,
  upload: Upload,
  refresh: RefreshCw,
};

export type Icon = keyof typeof Icons;
```

## 📄 components\ui\input.tsx
```tsx
import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
```

## 📄 components\ui\label.tsx
```tsx
"use client";

import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";

import { cn } from "@/lib/utils";

function Label({ className, ...props }: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Label };
```

## 📄 components\ui\popover.tsx
```tsx
"use client";

import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";

import { cn } from "@/lib/utils";

function Popover({ ...props }: React.ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

function PopoverTrigger({ ...props }: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

function PopoverContent({
  className,
  align = "center",
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content>) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-md border p-4 shadow-md outline-hidden",
          className,
        )}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
}

function PopoverAnchor({ ...props }: React.ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />;
}

export { Popover, PopoverTrigger, PopoverContent, PopoverAnchor };
```

## 📄 components\ui\progress.tsx
```tsx
"use client";

import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";

import { cn } from "@/lib/utils";

function Progress({
  className,
  value,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn("bg-primary/20 relative h-2 w-full overflow-hidden rounded-full", className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="bg-primary h-full w-full flex-1 transition-all"
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
    </ProgressPrimitive.Root>
  );
}

export { Progress };
```

## 📄 components\ui\radio-group.tsx
```tsx
"use client"

import * as React from "react"
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group"
import { CircleIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid gap-3", className)}
      {...props}
    />
  )
}

function RadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 aspect-square size-4 shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="relative flex items-center justify-center"
      >
        <CircleIcon className="fill-primary absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }
```

## 📄 components\ui\scroll-area.tsx
```tsx
"use client";

import * as React from "react";
import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area";

import { cn } from "@/lib/utils";

function ScrollArea({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.Root>) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn("relative", className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        className="focus-visible:ring-ring/50 size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:outline-1"
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
}

function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>) {
  return (
    <ScrollAreaPrimitive.ScrollAreaScrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      className={cn(
        "flex touch-none p-px transition-colors select-none",
        orientation === "vertical" && "h-full w-2.5 border-l border-l-transparent",
        orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent",
        className,
      )}
      {...props}
    >
      <ScrollAreaPrimitive.ScrollAreaThumb
        data-slot="scroll-area-thumb"
        className="bg-border relative flex-1 rounded-full"
      />
    </ScrollAreaPrimitive.ScrollAreaScrollbar>
  );
}

export { ScrollArea, ScrollBar };
```

## 📄 components\ui\select.tsx
```tsx
// components/ui/select.tsx
"use client";

import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react";

import { cn } from "@/lib/utils";

function Select({ ...props }: React.ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />;
}

function SelectGroup({ ...props }: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />;
}

function SelectValue({ ...props }: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />;
}

function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  size?: "sm" | "default";
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        "border-input data-placeholder:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDownIcon className="size-4 opacity-50" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

function SelectContent({
  className,
  children,
  position = "item-aligned",
  align = "center",
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        className={cn(
          "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-(--radix-select-content-available-height) min-w-32 origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border shadow-md",
          position === "popper" &&
            "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
          className,
        )}
        position={position}
        align={align}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          className={cn(
            "p-1",
            position === "popper" &&
              "h-(--radix-select-trigger-height) w-full min-w-(--radix-select-trigger-width) scroll-my-1",
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

function SelectLabel({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn("text-muted-foreground px-2 py-1.5 text-xs", className)}
      {...props}
    />
  );
}

function SelectItem({
  className,
  children,
  value,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item> & { value?: string }) {
  // Skip rendering if value is empty, null, or undefined
  if (!value || value.trim() === "") {
    return null;
  }

  return (
    <SelectPrimitive.Item
      value={value}
      data-slot="select-item"
      className={cn(
        "focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        className,
      )}
      {...props}
    >
      <span
        data-slot="select-item-indicator"
        className="absolute right-2 flex size-3.5 items-center justify-center"
      >
        <SelectPrimitive.ItemIndicator>
          <CheckIcon className="size-4" />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("bg-border pointer-events-none -mx-1 my-1 h-px", className)}
      {...props}
    />
  );
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn("flex cursor-default items-center justify-center py-1", className)}
      {...props}
    >
      <ChevronUpIcon className="size-4" />
    </SelectPrimitive.ScrollUpButton>
  );
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn("flex cursor-default items-center justify-center py-1", className)}
      {...props}
    >
      <ChevronDownIcon className="size-4" />
    </SelectPrimitive.ScrollDownButton>
  );
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
```

## 📄 components\ui\sheet.tsx
```tsx
"use client"

import * as React from "react"
import * as SheetPrimitive from "@radix-ui/react-dialog"
import { XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function Sheet({ ...props }: React.ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetPortal({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Portal>) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
      className={cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      )}
      {...props}
    />
  )
}

function SheetContent({
  className,
  children,
  side = "right",
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
  side?: "top" | "right" | "bottom" | "left"
}) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        className={cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
          side === "right" &&
            "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
          side === "left" &&
            "data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
          side === "top" &&
            "data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b",
          side === "bottom" &&
            "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t",
          className
        )}
        {...props}
      >
        {children}
        <SheetPrimitive.Close className="ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none">
          <XIcon className="size-4" />
          <span className="sr-only">Close</span>
        </SheetPrimitive.Close>
      </SheetPrimitive.Content>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-1.5 p-4", className)}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...props}
    />
  )
}

function SheetTitle({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn("text-foreground font-semibold", className)}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
```

## 📄 components\ui\skeleton.tsx
```tsx
import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("bg-accent animate-pulse rounded-md", className)}
      {...props}
    />
  )
}

export { Skeleton }
```

## 📄 components\ui\slider.tsx
```tsx
"use client";

import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";

import { cn } from "@/lib/utils";

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root>) {
  const _values = React.useMemo(
    () => (Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [min, max]),
    [value, defaultValue, min, max],
  );

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        "relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
        className,
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className={cn(
          "bg-muted relative grow overflow-hidden rounded-full data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5",
        )}
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className={cn(
            "bg-primary absolute data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
          )}
        />
      </SliderPrimitive.Track>
      {Array.from({ length: _values.length }, (_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          key={index}
          className="border-primary ring-ring/50 block size-4 shrink-0 rounded-full border bg-white shadow-sm transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
        />
      ))}
    </SliderPrimitive.Root>
  );
}

export { Slider };
```

## 📄 components\ui\sonner.tsx
```tsx
"use client";

import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react";
import { useTheme } from "next-themes";
import { Toaster as Sonner, type ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };
```

## 📄 components\ui\switch.tsx
```tsx
"use client";

import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";

import { cn } from "@/lib/utils";

function Switch({ className, ...props }: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0",
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
```

## 📄 components\ui\table.tsx
```tsx
"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div data-slot="table-container" className="relative w-full overflow-x-auto">
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  );
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return <thead data-slot="table-header" className={cn("[&_tr]:border-b", className)} {...props} />;
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  );
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("bg-muted/50 border-t font-medium [&>tr]:last:border-b-0", className)}
      {...props}
    />
  );
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors",
        className,
      )}
      {...props}
    />
  );
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [[role=checkbox]]:translate-y-0.5",
        className,
      )}
      {...props}
    />
  );
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[[role=checkbox]]:translate-y-0.5",
        className,
      )}
      {...props}
    />
  );
}

function TableCaption({ className, ...props }: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("text-muted-foreground mt-4 text-sm", className)}
      {...props}
    />
  );
}

export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption };
```

## 📄 components\ui\tabs.tsx
```tsx
"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";

import { cn } from "@/lib/utils";

function Tabs({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  );
}

function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        "bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-0.75",
        className,
      )}
      {...props}
    />
  );
}

function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "data-[state=active]:bg-background dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 outline-none", className)}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
```

## 📄 components\ui\textarea.tsx
```tsx
import * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
```

## 📄 components\ui\toast.tsx
```tsx
"use client";

import * as React from "react";
import * as ToastPrimitives from "@radix-ui/react-toast";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";

const ToastProvider = ToastPrimitives.Provider;

const ToastViewport = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Viewport>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Viewport>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Viewport
    ref={ref}
    className={cn(
      "fixed top-0 z-100 flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-105",
      className,
    )}
    {...props}
  />
));
ToastViewport.displayName = ToastPrimitives.Viewport.displayName;

const toastVariants = cva(
  "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
  {
    variants: {
      variant: {
        default: "border bg-background text-foreground",
        destructive:
          "destructive group border-destructive bg-destructive text-destructive-foreground",
        success: "success group border-green-500 bg-green-500 text-white",
        warning: "warning group border-yellow-500 bg-yellow-500 text-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

const Toast = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> & VariantProps<typeof toastVariants>
>(({ className, variant, ...props }, ref) => {
  return (
    <ToastPrimitives.Root
      ref={ref}
      className={cn(toastVariants({ variant }), className)}
      {...props}
    />
  );
});
Toast.displayName = ToastPrimitives.Root.displayName;

const ToastAction = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Action>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Action>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Action
    ref={ref}
    className={cn(
      "inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive",
      className,
    )}
    {...props}
  />
));
ToastAction.displayName = ToastPrimitives.Action.displayName;

const ToastClose = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Close>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Close>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Close
    ref={ref}
    className={cn(
      "absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.success]:text-white/80 group-[.success]:hover:text-white group-[.warning]:text-white/80 group-[.warning]:hover:text-white",
      className,
    )}
    toast-close=""
    {...props}
  >
    <X className="h-4 w-4" />
  </ToastPrimitives.Close>
));
ToastClose.displayName = ToastPrimitives.Close.displayName;

const ToastTitle = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Title>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Title>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Title ref={ref} className={cn("text-sm font-semibold", className)} {...props} />
));
ToastTitle.displayName = ToastPrimitives.Title.displayName;

const ToastDescription = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives.Description>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitives.Description>
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Description
    ref={ref}
    className={cn("text-sm opacity-90", className)}
    {...props}
  />
));
ToastDescription.displayName = ToastPrimitives.Description.displayName;

type ToastProps = React.ComponentPropsWithoutRef<typeof Toast>;
type ToastActionElement = React.ReactElement<typeof ToastAction>;

export {
  type ToastProps,
  type ToastActionElement,
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastAction,
};
```

## 📄 components\upload\AssignmentUpload.tsx
```tsx
// components/upload/AssignmentUpload.tsx
"use client";

import { useState } from "react";
import { UploadDropzone } from "@/lib/uploadthing-components";
import { FileText, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AssignmentUploadProps {
  assignmentId: string;
  courseId: string;
  lessonId: string;  
  onUploadComplete: (url: string, fileName: string) => void;
}

export function AssignmentUpload({
  assignmentId,
  courseId,
  lessonId,
  onUploadComplete,
}: AssignmentUploadProps) {
  const [files, setFiles] = useState<Array<{ url: string; name: string }>>([]);

  const handleComplete = (res: any[]) => {
    const uploaded = res.map((f) => ({ url: f.url, name: f.name }));
    setFiles(uploaded);
    if (uploaded[0]) onUploadComplete(uploaded[0].url, uploaded[0].name);
  };

  const handleRemove = () => {
    setFiles([]);
    onUploadComplete("", "");
  };

  return (
    <div className="space-y-6">
      {files.length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-green-600 font-medium">
            <Check className="h-5 w-5" />
            Submission uploaded
          </div>
          {files.map((file) => (
            <div
              key={file.url}
              className="flex items-center justify-between p-4 bg-muted rounded-lg"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-6 w-6 text-blue-500" />
                <div>
                  <p className="font-medium">{file.name}</p>
                  <a
                    href={file.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:underline"
                  >
                    View file
                  </a>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={handleRemove}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <Button variant="outline" onClick={handleRemove} className="w-full">
            Upload different file
          </Button>
        </div>
      ) : (
        <UploadDropzone
          endpoint="assignmentUploader"
          onClientUploadComplete={handleComplete}
          onUploadError={(err) => alert(err.message)}
         // input={{ metadata: { assignmentId, courseId, lessonId } }} as any
          appearance={{
            button: "bg-blue-600 hover:bg-blue-700 text-white",
            container: "border-2 border-dashed rounded-xl p-10",
            allowedContent: "text-sm text-gray-500",
          }}
        />
      )}
    </div>
  );
}
```

## 📄 components\upload\CourseBannerUpload.tsx
```tsx
// components/upload/CourseBannerUpload.tsx
"use client";

import { useState } from "react";
import { UploadButton } from "@/lib/uploadthing-components";
import { ImageIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CourseBannerUploadProps {
  onUploadComplete: (url: string) => void;
  existingUrl?: string;
  courseId?: string;
}

export function CourseBannerUpload({
  onUploadComplete,
  existingUrl,
  courseId,
}: CourseBannerUploadProps) {
  const [preview, setPreview] = useState(existingUrl || null);

  const handleUploadComplete = (res: any[]) => {
    const url = res?.[0]?.url;
    if (url) {
      setPreview(url);
      onUploadComplete(url);
    }
  };

  const handleRemove = () => {
    setPreview(null);
    onUploadComplete("");
  };

  return (
    <div className="space-y-6">
      {preview ? (
        <div className="relative group rounded-xl overflow-hidden">
          <img src={preview} alt="Banner" className="w-full h-80 object-cover" />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Button variant="destructive" size="lg" onClick={handleRemove}>
              <X className="h-5 w-5 mr-2" />
              Remove Banner
            </Button>
          </div>
        </div>
      ) : (
        <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center">
          <ImageIcon className="mx-auto h-20 w-20 text-gray-400 mb-6" />
          <h3 className="text-xl font-semibold mb-3">Upload Course Banner</h3>
          <p className="text-sm text-gray-600 mb-8">
            Wide image for course header • Recommended 1920×600px
          </p>
          <UploadButton
            endpoint="courseImageUploader"
            onClientUploadComplete={handleUploadComplete}
            onUploadError={(err) => alert(err.message)}
            // ← CORRECT: Use `content` instead of `input` for generated components
            content={
              courseId
                ? {
                    button: ({ ready, isUploading }) =>
                      ready ? "Upload Banner" : isUploading ? "Uploading..." : "Preparing...",
                  }
                : {}
            }
            // Pass metadata via middleware only — no client-side input needed
            appearance={{
              button:
                "bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-medium",
              container: "flex flex-col items-center",
              allowedContent: "hidden",
            }}
          />
        </div>
      )}
    </div>
  );
}
```

## 📄 components\upload\CourseMaterialUpload.tsx
```tsx
// components/upload/CourseMaterialUpload.tsx
"use client";

import { useState } from "react";
import { UploadDropzone } from "@/lib/uploadthing-components";
import { FileText, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CourseMaterialUploadProps {
  courseId: string;
  lessonId: string;
  onUploadComplete: (urls: string[], fileNames: string[]) => void;
  maxFiles?: number;
}

export function CourseMaterialUpload({
  courseId,
  lessonId,
  onUploadComplete,
  maxFiles = 10,
}: CourseMaterialUploadProps) {
  const [uploadedFiles, setUploadedFiles] = useState<Array<{ url: string; name: string }>>([]);

  const handleUploadComplete = (res: any[]) => {
    const newFiles = res.map((file) => ({
      url: file.url,
      name: file.name || "uploaded-file",
    }));

    const updatedFiles = [...uploadedFiles, ...newFiles];
    setUploadedFiles(updatedFiles);

    const urls = newFiles.map((f) => f.url);
    const fileNames = newFiles.map((f) => f.name);
    onUploadComplete(urls, fileNames);
  };

  const removeFile = (index: number) => {
    const newFiles = uploadedFiles.filter((_, i) => i !== index);
    setUploadedFiles(newFiles);
  };

  const canUploadMore = uploadedFiles.length < maxFiles;

  return (
    <div className="space-y-8">
      {/* Uploaded Files List */}
      {uploadedFiles.length > 0 && (
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
            Uploaded Materials ({uploadedFiles.length}/{maxFiles})
          </h4>
          <div className="space-y-3">
            {uploadedFiles.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center gap-4">
                  <FileText className="h-8 w-8 text-blue-500" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{file.name}</p>
                    <a
                      href={file.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:underline"
                    >
                      Open file
                    </a>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeFile(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upload Zone */}
      {canUploadMore && (
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-12 text-center hover:border-blue-400 dark:hover:border-blue-600 transition-colors">
          <FileText className="mx-auto h-16 w-16 text-gray-400 mb-6" />
          <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">
            Upload Course Materials
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
            Add PDFs, Word docs, PowerPoint, or ZIP files
          </p>
          <p className="text-xs text-gray-500 mb-8">
            Up to {maxFiles - uploadedFiles.length} more files • Max 16MB each
          </p>

          <UploadDropzone
            endpoint="courseMaterialUploader"
            onClientUploadComplete={handleUploadComplete}
            onUploadError={(error) => {
              alert(`Upload failed: ${error.message}`);
            }}
            // No `input` prop — metadata is handled server-side in middleware
            appearance={{
              button:
                "bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-4 rounded-lg text-base shadow-md transition-all",
              container: "flex flex-col items-center",
              allowedContent: "text-sm text-gray-500 mt-4",
              label: "text-lg font-medium text-gray-700 dark:text-gray-300",
              uploadIcon: "w-16 h-16 text-gray-400",
            }}
          />
        </div>
      )}

      {/* Max Files Reached Message */}
      {!canUploadMore && uploadedFiles.length > 0 && (
        <div className="p-6 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg text-center">
          <p className="text-amber-800 dark:text-amber-300 font-medium">
            Maximum {maxFiles} files reached
          </p>
          <p className="text-sm text-amber-700 dark:text-amber-400 mt-1">
            Remove some files to upload more
          </p>
        </div>
      )}
    </div>
  );
}
```

## 📄 components\upload\CourseThumbnailUpload.tsx
```tsx
// components/upload/CourseThumbnailUpload.tsx
"use client";

import { useEffect, useState } from "react";
import { UploadButton } from "@/lib/uploadthing-components";
import { ImageIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CourseThumbnailUploadProps {
   value?: string; 
  onChange?: (url: string) => void;
  existingUrl?: string;
  courseId?: string;
}

export function CourseThumbnailUpload({
  value,
  onChange,
  existingUrl,
  courseId,
}: CourseThumbnailUploadProps) {
  const [preview, setPreview] = useState(existingUrl || value || null);

useEffect(() => {
    setPreview(value || existingUrl || null);
  }, [value, existingUrl]);

  const handleUploadComplete = (res: any[]) => {
    const url = res?.[0]?.url;
    if (url) {
      setPreview(url);
      onChange?.(url);
    }
  };

  const handleRemove = () => {
    setPreview(null);
    onChange?.("");
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="text-base font-semibold text-gray-900 dark:text-white mb-2 block">
          Course Thumbnail
        </label>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
          Square image displayed in course cards and listings
          <br />
          Recommended: 1280×720px or 1:1 ratio • Max 4MB
        </p>
      </div>

      {preview ? (
        <div className="relative inline-block group">
          <img
            src={preview}
            alt="Course thumbnail preview"
            className="w-64 h-64 object-cover rounded-xl shadow-lg border border-gray-200 dark:border-gray-700"
          />
          <div className="absolute inset-0 bg-black/40 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Button variant="destructive" size="lg" onClick={handleRemove} className="shadow-xl">
              <X className="h-5 w-5 mr-2" />
              Remove Thumbnail
            </Button>
          </div>
        </div>
      ) : (
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-10 text-center hover:border-green-400 dark:hover:border-green-600 transition-colors">
          <ImageIcon className="mx-auto h-16 w-16 text-gray-400 mb-6" />
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
            Upload Course Thumbnail
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-8">
            Choose a high-quality square image
          </p>

          <UploadButton
            endpoint="courseImageUploader"
            onClientUploadComplete={handleUploadComplete}
            onUploadError={(err) => alert(`Upload failed: ${err.message}`)}
            // Generated component does NOT support `input` prop
            // Metadata is handled in middleware on server
            appearance={{
              button:
                "bg-green-600 hover:bg-green-700 text-white font-medium px-8 py-4 rounded-lg text-base shadow-md transition-all",
              container: "flex flex-col items-center",
              allowedContent: "hidden",
            }}
          />
        </div>
      )}
    </div>
  );
}
```

## 📄 components\upload\file-upload.tsx
```tsx
// components/upload/file-upload.tsx
"use client";
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Upload, X, Check, File, Image, Video } from "lucide-react";
import { toast } from "sonner";

interface FileUploadProps {
  onUploadComplete: (fileUrl: string) => void;
  accept?: string;
  maxSize?: number; // in MB
  folder?: string;
  label?: string;
}

export default function FileUpload({
  onUploadComplete,
  accept = "image/*,video/*,application/pdf,.doc,.docx",
  maxSize = 50,
  folder = "general",
  label = "Upload file",
}: FileUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check file size
    if (file.size > maxSize * 1024 * 1024) {
      toast.error(`File size must be less than ${maxSize}MB`);
      return;
    }

    setSelectedFile(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    setProgress(0);

    try {
      // 1. Get pre-signed URL from backend
      const uploadUrlResponse = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileName: selectedFile.name,
          fileType: selectedFile.type,
          folder,
        }),
      });

      if (!uploadUrlResponse.ok) {
        throw new Error("Failed to get upload URL");
      }

      const { uploadUrl, fileUrl } = await uploadUrlResponse.json();

      // 2. Upload file directly to S3
      const xhr = new XMLHttpRequest();

      xhr.upload.addEventListener("progress", (event) => {
        if (event.lengthComputable) {
          const percentComplete = (event.loaded / event.total) * 100;
          setProgress(Math.round(percentComplete));
        }
      });

      xhr.addEventListener("load", () => {
        if (xhr.status === 200) {
          toast.success("File uploaded successfully");
          onUploadComplete(fileUrl);
          setSelectedFile(null);
          setProgress(0);
        } else {
          toast.error("Upload failed");
        }
        setIsUploading(false);
      });

      xhr.addEventListener("error", () => {
        toast.error("Upload failed");
        setIsUploading(false);
      });

      xhr.open("PUT", uploadUrl);
      xhr.setRequestHeader("Content-Type", selectedFile.type);
      xhr.send(selectedFile);
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Upload failed");
      setIsUploading(false);
    }
  };

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith("image/")) return <Image className="h-4 w-4" />;
    if (fileType.startsWith("video/")) return <Video className="h-4 w-4" />;
    return <File className="h-4 w-4" />;
  };

  return (
    <div className="space-y-4">
      <div
        className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-gray-400 transition-colors"
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept={accept}
          onChange={handleFileSelect}
          disabled={isUploading}
        />

        {selectedFile ? (
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-2">
              {getFileIcon(selectedFile.type)}
              <span className="font-medium truncate">{selectedFile.name}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedFile(null);
                  setProgress(0);
                }}
                className="h-6 w-6"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
            <p className="text-sm text-gray-500">
              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
        ) : (
          <>
            <Upload className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600">{label}</p>
            <p className="text-sm text-gray-500 mt-2">Click to browse or drag and drop</p>
            <p className="text-xs text-gray-400 mt-1">Max file size: {maxSize}MB</p>
          </>
        )}
      </div>

      {selectedFile && !isUploading && (
        <Button onClick={handleUpload} className="w-full">
          <Upload className="mr-2 h-4 w-4" />
          Upload File
        </Button>
      )}

      {isUploading && (
        <div className="space-y-2">
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between text-sm">
            <span>Uploading...</span>
            <span>{progress}%</span>
          </div>
        </div>
      )}
    </div>
  );
}
```

## 📄 components\upload\LessonVideoUpload.tsx
```tsx
// components/upload/LessonVideoUpload.tsx
"use client";

import { useState } from "react";
import { UploadDropzone } from "@/lib/uploadthing-components";
import { Video, CheckCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";

interface LessonVideoUploadProps {
  value?: string;                           // ✅ Single URL string
  onChange?: (url: string) => void;         // ✅ Single URL callback
  existingUrl?: string;
}

export function LessonVideoUpload({ onChange, existingUrl }: LessonVideoUploadProps) {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState(existingUrl || "");

  const params = useParams();
  const courseId = params?.courseId as string;
  const lessonId = params?.lessonId as string;

  const handleUploadComplete = (res: any[]) => {
    setIsUploading(false);
    const url = res?.[0]?.url;
    if (url) {
      setUploadedUrl(url);
      handleUploadComplete(url);
      setUploadProgress(100);
      setTimeout(() => setUploadProgress(0), 2000);
    }
  };

  const handleReplace = () => {
    setUploadedUrl("");
    setUploadProgress(0);
  };

  return (
    <div className="space-y-6">
      {uploadedUrl ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-green-600 font-medium">
            <CheckCircle className="h-5 w-5" />
            Video uploaded successfully
          </div>
          <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-lg">
            <video src={uploadedUrl} controls className="w-full h-full">
              Your browser does not support the video tag.
            </video>
          </div>
          <Button variant="outline" onClick={handleReplace} className="w-full">
            Replace Video
          </Button>
        </div>
      ) : (
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-12 text-center hover:border-blue-400 transition-colors">
          <Video className="mx-auto h-16 w-16 text-gray-400 mb-6" />
          <h3 className="text-xl font-semibold mb-3">Upload Lesson Video</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-8">
            MP4 recommended • Max 64MB
          </p>

          {isUploading && (
            <div className="space-y-3 mb-6">
              <Progress value={uploadProgress} className="w-72 mx-auto" />
              <p className="text-sm text-gray-600">Uploading... {uploadProgress}%</p>
            </div>
          )}

          <UploadDropzone
            endpoint="lessonVideoUploader"
            onClientUploadComplete={handleUploadComplete}
            onUploadProgress={(p) => {
              setIsUploading(true);
              setUploadProgress(p);
            }}
            onUploadError={(err) => {
              setIsUploading(false);
              alert(`Upload failed: ${err.message}`);
            }}
            appearance={{
              button:
                "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 py-4 rounded-xl text-lg shadow-lg transition-all",
              container: "flex flex-col items-center",
              allowedContent: "text-sm text-gray-500 mt-4",
              label: "text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4",
              uploadIcon: "w-20 h-20 text-gray-400 mb-6",
            }}
          />
        </div>
      )}
    </div>
  );
}
```

## 📄 components\user\ProfilePictureUpload.tsx
```tsx
// components/upload/ProfilePictureUpload.tsx
"use client";

import { useState } from "react";
import { UploadButton } from "@/lib/uploadthing-components";
import { User, Camera, X } from "lucide-react";
import { Button } from "@/components/ui/button";

import { useAppDispatch } from "@/hooks/useAppSelector";
import { showSuccess, showError } from "@/features/ui/uiSlice";

interface ProfilePictureUploadProps {
  existingUrl?: string | null;
  onUpdate?: (url: string | null) => void;
}

export function ProfilePictureUpload({ existingUrl, onUpdate }: ProfilePictureUploadProps) {
  const dispatch = useAppDispatch();
  const [avatarUrl, setAvatarUrl] = useState<string | null>(existingUrl || null);
  const [isUploading, setIsUploading] = useState(false);

  const handleUploadComplete = async (res: any[]) => {
    setIsUploading(false);
    const url = res?.[0]?.url;
    if (url) {
      setAvatarUrl(url);

      try {
        const response = await fetch("/api/users/profile/picture", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ avatarUrl: url }),
        });

        if (!response.ok) throw new Error("Failed to save profile picture");

        dispatch(showSuccess("Profile picture updated!"));
        onUpdate?.(url);
      } catch (error) {
        dispatch(showError("Failed to save profile picture"));
      }
    }
  };

  const handleUploadError = () => {
    setIsUploading(false);
    dispatch(showError("Upload failed. Please try again."));
  };

  const handleRemove = async () => {
    setAvatarUrl(null);

    try {
      await fetch("/api/users/profile/picture", {
        method: "DELETE",
      });
      dispatch(showSuccess("Profile picture removed"));
      onUpdate?.(null);
    } catch (error) {
      dispatch(showError("Failed to remove profile picture"));
    }
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      <div className="relative">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt="Profile"
            className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-2xl"
          />
        ) : (
          <div className="w-40 h-40 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center border-4 border-white shadow-2xl">
            <User className="w-20 h-20 text-gray-400 dark:text-gray-500" />
          </div>
        )}

        {/* Upload Button Overlay */}
        <div className="absolute bottom-0 right-0 translate-x-2 translate-y-2">
          <UploadButton
            endpoint="profilePictureUploader"
            onClientUploadComplete={handleUploadComplete}
            onUploadError={handleUploadError}
            content={{
              button({ ready, isUploading }) {
                return (
                  <Button
                    type="button"
                    size="icon"
                    className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 shadow-xl"
                    disabled={!ready || isUploading}
                  >
                    <Camera className="h-6 w-6 text-white" />
                    {isUploading && (
                      <span className="absolute inset-0 flex items-center justify-center text-xs">
                        ...
                      </span>
                    )}
                  </Button>
                );
              },
            }}
            appearance={{
              allowedContent: "hidden",
            }}
          />
        </div>
      </div>

      {avatarUrl && (
        <Button
          variant="outline"
          size="sm"
          onClick={handleRemove}
          disabled={isUploading}
          className="text-red-600 hover:text-red-700 hover:border-red-600"
        >
          <X className="w-4 h-4 mr-2" />
          Remove Picture
        </Button>
      )}

      {isUploading && (
        <p className="text-sm text-blue-600 font-medium animate-pulse">Uploading...</p>
      )}
    </div>
  );
}
```

## 📄 components.json
```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "app/globals.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "iconLibrary": "lucide",
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "registries": {}
}
```

## 📄 docs\PRODUCTION_DEPLOYMENT_CHECKLIST.md
```markdown
# Production Deployment Checklist

Add your deployment notes here.
```

## 📄 eslint.config.mjs
```mjs
// eslint.config.mjs
import nextPlugin from "@next/eslint-plugin-next";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import reactHooks from "eslint-plugin-react-hooks";
import pluginJs from "@eslint/js";
import globals from "globals";

export default [
  {
    ignores: ["node_modules/**", ".next/**", "dist/**"],
  },
  {
    files: ["**/*.{ts,tsx,js,jsx}"], 
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: globals.browser,
      parser: tsParser,  // ✅ Added required parser
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
      "@next/next": nextPlugin,
      "react-hooks": reactHooks, 

       // ✅ React Hooks rules
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      
      // ✅ Your custom rules
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": ["warn"],
      "@next/next/no-img-element": "off",
    },
    rules: {
      ...nextPlugin.configs.recommended.rules,  // ✅ Next.js recommended rules
      ...pluginJs.configs.recommended.rules,    // ✅ JS recommended rules
      "react-hooks/exhaustive-deps": "warn",
      "no-unused-vars": "off",                  // ✅ Disabled (TS handles this)
      "@typescript-eslint/no-unused-vars": ["warn"],
      "@next/next/no-img-element": "off",
    },
    settings: {
      react: { version: "detect" },
      next: { rootDir: "." },
    },
  },
];
```

## 📄 features\auth\authSlice.ts
```typescript
// features/auth/authSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

export interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
  role: "STUDENT" | "INSTRUCTOR" | "ADMIN";
  isActive?: boolean;
  emailVerified?: boolean;
  createdAt?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

// Check authentication status
export const checkAuth = createAsyncThunk("auth/checkAuth", async (_, { rejectWithValue }) => {
  try {
    const response = await fetch("/api/auth/session");
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error: any) {
    return rejectWithValue(error.message || "Failed to check authentication");
  }
});

// Login user
export const login = createAsyncThunk(
  "auth/login",
  async (credentials: { email: string; password: string }, { rejectWithValue }) => {
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to login");
    }
  },
);

// Logout user
export const logout = createAsyncThunk("auth/logout", async (_, { rejectWithValue }) => {
  try {
    const response = await fetch("/api/auth/logout", {
      method: "POST",
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return true;
  } catch (error: any) {
    return rejectWithValue(error.message || "Failed to logout");
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    resetAuth: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Check Auth
      .addCase(checkAuth.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user || null;
        state.isAuthenticated = !!action.payload.user;
      })
      .addCase(checkAuth.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Login
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Logout
      .addCase(logout.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
      })
      .addCase(logout.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setUser, clearError, resetAuth } = authSlice.actions;
export default authSlice.reducer;
```

## 📄 features\courses\courseSlice.ts
```typescript
// features/courses/courseSlice.ts - UPDATED
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Course } from "@/types/course";

interface CoursesState {
  courses: Course[];
  currentCourse: Course | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: CoursesState = {
  courses: [],
  currentCourse: null,
  isLoading: false,
  error: null,
};

// Fetch all courses
export const fetchCourses = createAsyncThunk(
  "courses/fetchCourses",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch("/api/courses");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch courses");
    }
  },
);

// Fetch single course
export const fetchCourseById = createAsyncThunk(
  "courses/fetchCourseById",
  async (courseId: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/courses/${courseId}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch course");
    }
  },
);

const coursesSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {
    setCourses: (state, action: PayloadAction<Course[]>) => {
      state.courses = action.payload;
    },
    setCurrentCourse: (state, action: PayloadAction<Course | null>) => {
      state.currentCourse = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    resetCoursesState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Fetch Courses
      .addCase(fetchCourses.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.isLoading = false;
        state.courses = action.payload;
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) || "Failed to fetch courses";
      })
      // Fetch Course by ID
      .addCase(fetchCourseById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCourseById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentCourse = action.payload;
      })
      .addCase(fetchCourseById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) || "Failed to fetch course";
      });
  },
});

export const { setCourses, setCurrentCourse, clearError, resetCoursesState } = coursesSlice.actions;

export default coursesSlice.reducer;
```

## 📄 features\enrollments\enrollmentSlice.ts
```typescript
// features/enrollments/enrollmentSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  progress: number;
  completedLessons: string[];
  enrolledAt: string;
  lastAccessedAt?: string;
  amountPaid: number;
  paymentId?: string;
  completed?: boolean;
  completedAt?: string;
}

interface EnrollmentsState {
  enrollments: Enrollment[];
  currentEnrollment: Enrollment | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: EnrollmentsState = {
  enrollments: [],
  currentEnrollment: null,
  isLoading: false,
  error: null,
};

// Fetch user's enrollments
export const fetchUserEnrollments = createAsyncThunk(
  "enrollments/fetchUserEnrollments",
  async (userId: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/enrollments?userId=${userId}`);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch enrollments");
    }
  },
);

// Fetch enrollment by course
export const fetchEnrollmentByCourse = createAsyncThunk(
  "enrollments/fetchEnrollmentByCourse",
  async ({ userId, courseId }: { userId: string; courseId: string }, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/enrollments?userId=${userId}&courseId=${courseId}`);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      return Array.isArray(data) && data.length > 0 ? data[0] : null;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch enrollment");
    }
  },
);

// Create new enrollment
export const createEnrollment = createAsyncThunk(
  "enrollments/createEnrollment",
  async ({ courseId, userId }: { courseId: string; userId: string }, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/courses/${courseId}/enroll`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to create enrollment");
    }
  },
);

// Update enrollment progress
export const updateEnrollmentProgress = createAsyncThunk(
  "enrollments/updateProgress",
  async (
    { enrollmentId, progress }: { enrollmentId: string; progress: number },
    { rejectWithValue },
  ) => {
    try {
      const response = await fetch(`/api/enrollments/${enrollmentId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ progress }),
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to update enrollment");
    }
  },
);

const enrollmentsSlice = createSlice({
  name: "enrollments",
  initialState,
  reducers: {
    setEnrollments: (state, action: PayloadAction<Enrollment[]>) => {
      state.enrollments = action.payload;
    },
    setCurrentEnrollment: (state, action: PayloadAction<Enrollment | null>) => {
      state.currentEnrollment = action.payload;
    },
    updateLocalProgress: (state, action: PayloadAction<{ courseId: string; progress: number }>) => {
      const enrollment = state.enrollments.find((e) => e.courseId === action.payload.courseId);
      if (enrollment) {
        enrollment.progress = action.payload.progress;
        if (action.payload.progress === 100) {
          enrollment.completed = true;
          enrollment.completedAt = new Date().toISOString();
        }
      }
    },
    markLessonComplete: (state, action: PayloadAction<{ courseId: string; lessonId: string }>) => {
      const enrollment = state.enrollments.find((e) => e.courseId === action.payload.courseId);
      if (enrollment && !enrollment.completedLessons.includes(action.payload.lessonId)) {
        enrollment.completedLessons.push(action.payload.lessonId);
      }
    },
    clearError: (state) => {
      state.error = null;
    },
    resetEnrollments: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Fetch User Enrollments
      .addCase(fetchUserEnrollments.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUserEnrollments.fulfilled, (state, action) => {
        state.isLoading = false;
        state.enrollments = action.payload;
      })
      .addCase(fetchUserEnrollments.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Fetch Enrollment by Course
      .addCase(fetchEnrollmentByCourse.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchEnrollmentByCourse.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentEnrollment = action.payload;
      })
      .addCase(fetchEnrollmentByCourse.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Create Enrollment
      .addCase(createEnrollment.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createEnrollment.fulfilled, (state, action) => {
        state.isLoading = false;
        state.enrollments.push(action.payload);
        state.currentEnrollment = action.payload;
      })
      .addCase(createEnrollment.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Update Enrollment Progress
      .addCase(updateEnrollmentProgress.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateEnrollmentProgress.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.enrollments.findIndex((e) => e.id === action.payload.id);
        if (index !== -1) {
          state.enrollments[index] = action.payload;
        }
        if (state.currentEnrollment?.id === action.payload.id) {
          state.currentEnrollment = action.payload;
        }
      })
      .addCase(updateEnrollmentProgress.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  setEnrollments,
  setCurrentEnrollment,
  updateLocalProgress,
  markLessonComplete,
  clearError,
  resetEnrollments,
} = enrollmentsSlice.actions;

export default enrollmentsSlice.reducer;
```

## 📄 features\ui\uiSlice.ts
```typescript
// features/ui/uiSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Notification {
  id: string;
  type: "success" | "error" | "warning" | "info";
  message: string;
  duration?: number;
}

export interface Modal {
  id: string;
  isOpen: boolean;
  props?: any;
}

interface UIState {
  isLoading: boolean;
  loadingText?: string;
  notifications: Notification[];
  modals: Modal[];
  sidebarOpen: boolean;
  theme: "light" | "dark" | "system";
  currentPage: string;
}

const initialState: UIState = {
  isLoading: false,
  loadingText: undefined,
  notifications: [],
  modals: [],
  sidebarOpen: false,
  theme: "light",
  currentPage: "/",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean | { isLoading: boolean; text?: string }>) => {
      if (typeof action.payload === "boolean") {
        state.isLoading = action.payload;
        state.loadingText = undefined;
      } else {
        state.isLoading = action.payload.isLoading;
        state.loadingText = action.payload.text;
      }
    },

    addNotification: (state, action: PayloadAction<Omit<Notification, "id"> | Notification>) => {
      const notification = {
        ...action.payload,
        id: "id" in action.payload ? action.payload.id : Date.now().toString(),
      };
      state.notifications.push(notification);
    },

    removeNotification: (state, action: PayloadAction<string>) => {
      state.notifications = state.notifications.filter((n) => n.id !== action.payload);
    },

    clearNotifications: (state) => {
      state.notifications = [];
    },

    openModal: (state, action: PayloadAction<{ id: string; props?: any }>) => {
      const existingModal = state.modals.find((m) => m.id === action.payload.id);
      if (existingModal) {
        existingModal.isOpen = true;
        existingModal.props = action.payload.props;
      } else {
        state.modals.push({
          id: action.payload.id,
          isOpen: true,
          props: action.payload.props,
        });
      }
    },

    closeModal: (state, action: PayloadAction<string>) => {
      const modal = state.modals.find((m) => m.id === action.payload);
      if (modal) {
        modal.isOpen = false;
      }
    },

    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },

    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },

    setTheme: (state, action: PayloadAction<"light" | "dark" | "system">) => {
      state.theme = action.payload;
      // You might want to also update localStorage or cookies here
      if (typeof window !== "undefined") {
        localStorage.setItem("theme", action.payload);
      }
    },

    setCurrentPage: (state, action: PayloadAction<string>) => {
      state.currentPage = action.payload;
    },

    resetUI: () => initialState,
  },
});

// Helper actions (these can be used as thunks or in components)
export const showSuccess = (message: string, duration?: number) =>
  uiSlice.actions.addNotification({
    type: "success",
    message,
    duration,
  });

export const showError = (message: string, duration?: number) =>
  uiSlice.actions.addNotification({
    type: "error",
    message,
    duration,
  });

export const showWarning = (message: string, duration?: number) =>
  uiSlice.actions.addNotification({
    type: "warning",
    message,
    duration,
  });

export const showInfo = (message: string, duration?: number) =>
  uiSlice.actions.addNotification({
    type: "info",
    message,
    duration,
  });

export const {
  setLoading,
  addNotification,
  removeNotification,
  clearNotifications,
  openModal,
  closeModal,
  toggleSidebar,
  setSidebarOpen,
  setTheme,
  setCurrentPage,
  resetUI,
} = uiSlice.actions;

export default uiSlice.reducer;
```

## 📄 features\ui\uiThunks.ts
```typescript

```

## 📄 hooks\use-toast.ts
```typescript
"use client";

import * as React from "react";

export type ToastVariant = "default" | "destructive" | "success" | "warning";

export interface ToastProps {
  id?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  variant?: ToastVariant;
  action?: React.ReactNode;
  duration?: number;
  onOpenChange?: (open: boolean) => void;
}

export interface Toast extends ToastProps {
  id: string;
  open: boolean;
}

const TOAST_LIMIT = 5;
const TOAST_REMOVE_DELAY = 1000;

type ActionType =
  | {
      type: "ADD_TOAST";
      toast: Toast;
    }
  | {
      type: "UPDATE_TOAST";
      toast: Partial<Toast> & { id: string };
    }
  | {
      type: "DISMISS_TOAST";
      toastId?: string;
    }
  | {
      type: "REMOVE_TOAST";
      toastId?: string;
    };

interface State {
  toasts: Toast[];
}

const toastTimeouts = new Map<string, ReturnType<typeof setTimeout>>();

const addToRemoveQueue = (toastId: string) => {
  if (toastTimeouts.has(toastId)) {
    return;
  }

  const timeout = setTimeout(() => {
    toastTimeouts.delete(toastId);
    dispatch({
      type: "REMOVE_TOAST",
      toastId: toastId,
    });
  }, TOAST_REMOVE_DELAY);

  toastTimeouts.set(toastId, timeout);
};

export const reducer = (state: State, action: ActionType): State => {
  switch (action.type) {
    case "ADD_TOAST":
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      };

    case "UPDATE_TOAST":
      return {
        ...state,
        toasts: state.toasts.map((t) => (t.id === action.toast.id ? { ...t, ...action.toast } : t)),
      };

    case "DISMISS_TOAST": {
      const { toastId } = action;

      if (toastId) {
        addToRemoveQueue(toastId);
        return {
          ...state,
          toasts: state.toasts.map((t) => (t.id === toastId ? { ...t, open: false } : t)),
        };
      }

      return {
        ...state,
        toasts: state.toasts.map((t) => ({ ...t, open: false })),
      };
    }

    case "REMOVE_TOAST":
      if (action.toastId === undefined) {
        return {
          ...state,
          toasts: [],
        };
      }
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId),
      };
  }
};

const listeners: Array<(state: State) => void> = [];

let memoryState: State = { toasts: [] };

function dispatch(action: ActionType) {
  memoryState = reducer(memoryState, action);
  listeners.forEach((listener) => {
    listener(memoryState);
  });
}

function toast(props: ToastProps) {
  const id = Math.random().toString(36).substring(2, 9);

  const update = (props: ToastProps) =>
    dispatch({
      type: "UPDATE_TOAST",
      toast: { ...props, id },
    });

  const dismiss = () => dispatch({ type: "DISMISS_TOAST", toastId: id });

  dispatch({
    type: "ADD_TOAST",
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss();
      },
    },
  });

  // Auto-dismiss if duration is provided
  if (props.duration !== undefined && props.duration > 0) {
    setTimeout(() => dismiss(), props.duration);
  }

  return {
    id,
    dismiss,
    update,
  };
}

// Toast helper functions
toast.success = (props: Omit<ToastProps, "variant">) => {
  return toast({
    ...props,
    variant: "success",
    duration: props.duration ?? 5000,
  });
};

toast.error = (props: Omit<ToastProps, "variant">) => {
  return toast({
    ...props,
    variant: "destructive",
    duration: props.duration ?? 5000,
  });
};

toast.warning = (props: Omit<ToastProps, "variant">) => {
  return toast({
    ...props,
    variant: "warning",
    duration: props.duration ?? 5000,
  });
};

toast.info = (props: ToastProps) => {
  return toast({
    ...props,
    variant: "default",
    duration: props.duration ?? 3000,
  });
};

toast.dismiss = (toastId?: string) => {
  dispatch({ type: "DISMISS_TOAST", toastId });
};

toast.promise = <T>(
  promise: Promise<T>,
  messages: {
    loading: string;
    success: string | ((data: T) => string);
    error: string | ((error: unknown) => string);
  },
  options?: Omit<ToastProps, "title">,
) => {
  const loadingId = toast({
    title: messages.loading,
    variant: "default",
    duration: 0, // No auto-dismiss for loading
    ...options,
  });

  promise
    .then((data) => {
      const successMessage =
        typeof messages.success === "function" ? messages.success(data) : messages.success;

      toast.success({
        title: successMessage,
        ...options,
      });
    })
    .catch((error) => {
      const errorMessage =
        typeof messages.error === "function" ? messages.error(error) : messages.error;

      toast.error({
        title: errorMessage,
        ...options,
      });
    })
    .finally(() => {
      toast.dismiss(loadingId.id);
    });
};

function useToast() {
  const [state, setState] = React.useState<State>(memoryState);

  React.useEffect(() => {
    listeners.push(setState);
    return () => {
      const index = listeners.indexOf(setState);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    };
  }, [state]);

  return {
    ...state,
    toast,
    dismiss: toast.dismiss,
    success: toast.success,
    error: toast.error,
    warning: toast.warning,
    info: toast.info,
    promise: toast.promise,
  };
}

export { useToast, toast };
```

## 📄 hooks\useAppSelector.ts
```typescript
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

## 📄 hooks\useUpload.ts
```typescript
import { useState } from "react";
import { generateReactHelpers } from "@uploadthing/react";
import type { OurFileRouter } from "@/lib/uploadthing";

const { useUploadThing } = generateReactHelpers<OurFileRouter>();

interface UseUploadOptions {
  onSuccess?: (urls: string[], metadata?: any) => void;
  onError?: (error: Error) => void;
  onProgress?: (progress: number) => void;
}

export function useUpload(endpoint: keyof OurFileRouter, options: UseUploadOptions = {}) {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);

  const { startUpload, isUploading: utIsUploading } = useUploadThing(endpoint, {
    onClientUploadComplete: (res) => {
      setIsUploading(false);
      const urls = res?.map((r) => r.url) || [];
      setUploadedFiles(urls);
      options.onSuccess?.(urls, res);
    },
    onUploadError: (error) => {
      setIsUploading(false);
      options.onError?.(error);
    },
    onUploadProgress: (progress) => {
      setProgress(progress);
      options.onProgress?.(progress);
    },
  });

  const uploadFiles = async (files: File[], input?: any) => {
    setIsUploading(true);
    setProgress(0);

    try {
      await startUpload(files, input);
    } catch (error) {
      setIsUploading(false);
      throw error;
    }
  };

  const reset = () => {
    setUploadedFiles([]);
    setProgress(0);
  };

  return {
    uploadFiles,
    isUploading: isUploading || utIsUploading,
    progress,
    uploadedFiles,
    reset,
  };
}
```

## 📄 hooks\useUploadThing.ts
```typescript
"use client";

import { generateReactHelpers } from "@uploadthing/react";
import type { OurFileRouter } from "@/lib/uploadthing";

// Create the hook helpers with your router type
export const { useUploadThing } = generateReactHelpers<OurFileRouter>();
```

## 📄 instrumentation-client.ts
```typescript
// intrumentation-client.ts
// This file configures the initialization of Sentry on the client.
// The added config here will be used whenever a users loads a page in their browser.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://b9a12254f53f90d2aa5cebaf065eeeb2@o4510674314723328.ingest.us.sentry.io/4510674344935424",

  // Add optional integrations for additional features
  integrations: [Sentry.replayIntegration()],

  // Define how likely traces are sampled. Adjust this value in production, or use tracesSampler for greater control.
  tracesSampleRate: 1,
  // Enable logs to be sent to Sentry
  enableLogs: true,

  // Define how likely Replay events are sampled.
  // This sets the sample rate to be 10%. You may want this to be 100% while
  // in development and sample at a lower rate in production
  replaysSessionSampleRate: 0.1,

  // Define how likely Replay events are sampled when an error occurs.
  replaysOnErrorSampleRate: 1.0,

  // Enable sending user PII (Personally Identifiable Information)
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/configuration/options/#sendDefaultPii
  sendDefaultPii: true,
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
```

## 📄 instrumentation.ts
```typescript
// intrumentation.ts
import * as Sentry from "@sentry/nextjs";

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("./sentry.server.config");
  }

  if (process.env.NEXT_RUNTIME === "edge") {
    await import("./sentry.edge.config");
  }
}

export const onRequestError = Sentry.captureRequestError;
```

## 📄 jest.config.js
```javascript
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
};
```

## 📄 lib\api-handler.ts
```typescript
// lib/api-handler.ts
export async function apiHandler(fn: Function, req: Request, role?: string) {
  try {
    const result = await fn(req);
    return Response.json(result);
  } catch (error: any) {
    console.error(error);
    return Response.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
```

## 📄 lib\api-response.ts
```typescript
// lib/api-response.ts
export function successResponse(data: any, status = 200) {
  return Response.json({ success: true, data }, { status });
}

export function errorResponse(message: string, status = 400) {
  return Response.json({ success: false, error: message }, { status });
}

export function notFoundResponse(entity = "Resource") {
  return errorResponse(`${entity} not found`, 404);
}

export function unauthorizedResponse() {
  return errorResponse("Unauthorized", 401);
}

export function serverErrorResponse(error: any) {
  console.error("API Error:", error);
  return errorResponse("Internal Server Error", 500);
}
```

## 📄 lib\auth.ts
```typescript
// // lib/auth.ts 
// import { NextAuthOptions, User, getServerSession } from "next-auth";
// import CredentialsProvider from "next-auth/providers/credentials";
// import GoogleProvider from "next-auth/providers/google";
// import { PrismaAdapter } from "@auth/prisma-adapter";
// import { prisma } from "@/lib/prisma";
// import bcrypt from "bcryptjs";
// import { z } from "zod";

// // Validation schema for credentials
// // const credentialsSchema = z.object({
// //   email: z.string().email({message:"Invalid email address"}),
// //   password: z.string().min(6, {message:"Password must be at least 6 characters"}),
// // });

// const credentialsSchema = z.object({
//   email: z.string()
//     .email({ message: "Please enter a valid email address" })
//     .min(1, { message: "Email is required" }),
//   password: z.string()
//     .min(6, { message: "Password must be at least 6 characters long" })
//     .max(50, { message: "Password is too long" }),
// });

// export const authOptions: NextAuthOptions = {
//   adapter: PrismaAdapter(prisma) as any, // ← Only this line fixes the type error

//   secret: process.env.NEXTAUTH_SECRET,
//   session: {
//     strategy: "jwt",
//     maxAge: 30 * 24 * 60 * 60, // 30 days
//   },
//   pages: {
//     signIn: "/login",
//     error: "/auth/error",
//     verifyRequest: "/auth/verify-request",
//   },
//   providers: [
//     GoogleProvider({
//       clientId: process.env.GOOGLE_CLIENT_ID!,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
//       profile(profile) {
//         return {
//           id: profile.sub,
//           name: profile.name,
//           email: profile.email,
//           image: profile.picture,
//           // Default new Google users to STUDENT role
//           role: "STUDENT" as const,
//         };
//       },
//     }),
//     CredentialsProvider({
//       name: "Credentials",
//       credentials: {
//         email: { label: "Email", type: "email" },
//         password: { label: "Password", type: "password" },
//       },
//       async authorize(credentials) {
//         try {
//           const validatedCredentials = credentialsSchema.parse(credentials);
          
//           const user = await prisma.user.findUnique({
//             where: { email: validatedCredentials.email.toLowerCase() },
//           });

//           if (!user || !user.password) {
//             throw new Error("Invalid email or password");
//           }

//           const isPasswordValid = await bcrypt.compare(
//             validatedCredentials.password,
//             user.password
//           );

//           if (!isPasswordValid) {
//             throw new Error("Invalid email or password");
//           }

//           return {
//             id: user.id,
//             email: user.email,
//             name: user.name,
//             role: user.role,
//             image: user.image,
//           };
//         } catch (error) {
//           if (error instanceof z.ZodError) {
//             throw new Error("Invalid email or password");
//           }
//           throw error;
//         }
//       },
//     }),
//   ],

//   callbacks: {
//     async jwt({ token, user, trigger, session }) {
//       if (user) {
//         token.id = user.id;
//         token.role = user.role;
//         token.email = user.email;
//       }
      
//       if (trigger === "update" && session?.user) {
//         token.name = session.user.name;
//         token.image = session.user.image;
//       }
      
//       return token;
//     },
//     async session({ session, token }) {
//       if (session.user) {
//         session.user.id = token.id as string;
//         session.user.role = token.role as string;
//         session.user.email = token.email as string;
//       }
//       return session;
//     },
//     async redirect({ url, baseUrl }) {
//       if (url.startsWith("/")) return `${baseUrl}${url}`;
//       else if (new URL(url).origin === baseUrl) return url;
//       return baseUrl;
//     },
//   },
//   events: {
//     async signIn({ user, account, isNewUser }) {
//       if (isNewUser && account?.provider === "google") {
//         await prisma.user.update({
//           where: { id: user.id },
//           data: { emailVerified: new Date() },
//         });
//       }
//     },
//   },
//   debug: process.env.NODE_ENV === "development",
// };

// // Helper
// export const getServerAuthSession = () => getServerSession(authOptions);

// // Types
// declare module "next-auth" {
//   interface Session {
//     user: {
//       id: string;
//       name?: string | null;
//       email?: string | null;
//       image?: string | null;
//       role: string;
//     };
//   }
  
//   interface User {
//     role: string;
//   }
// }

// declare module "next-auth/jwt" {
//   interface JWT {
//     id: string;
//     role: string;
//   }
// }

// lib/auth.ts
import { NextAuthOptions, User } from "next-auth";
import { getServerSession } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";

// Validation schema for credentials login
const credentialsSchema = z.object({
  email: z.string()
    .email({ message: "Please enter a valid email address" })
    .min(1, { message: "Email is required" }),
  password: z.string()
    .min(6, { message: "Password must be at least 6 characters long" })
    .max(50, { message: "Password is too long" }),
});

export const authOptions: NextAuthOptions = {
  // Use Prisma adapter (type assertion needed due to current type mismatch)
  adapter: PrismaAdapter(prisma) as any,

  secret: process.env.NEXTAUTH_SECRET,

  session: {
  strategy: "jwt",
  maxAge: 30 * 24 * 60 * 60,
  updateAge: 4 * 60 * 60, // check session every 4 hours instead of every minute
},

  pages: {
    signIn: "/login",
    error: "/auth/error",
    verifyRequest: "/auth/verify-request",
  },

  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      // Custom profile mapping for Google users
      profile(profile) {
        return {
          id: profile.sub,
          name: profile.name,
          email: profile.email,
          image: profile.picture,
          // Default new Google users to STUDENT role
          role: "STUDENT" as const,
        };
      },
    }),

    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          // Validate input
          const validated = credentialsSchema.parse(credentials);

          // Find user
          const user = await prisma.user.findUnique({
            where: { email: validated.email.toLowerCase() },
          });

          if (!user || !user.password) {
            throw new Error("Invalid email or password");
          }

          // Verify password
          const isValid = await bcrypt.compare(validated.password, user.password);
          if (!isValid) {
            throw new Error("Invalid email or password");
          }

          // Return user object for JWT/session
          return {
            id: user.id,
            name: user.name,
            email: user.email,
            image: user.image,
            role: user.role,
          };
        } catch (error) {
          // Zod or other errors → throw generic message
          throw new Error("Invalid email or password");
        }
      },
    }),
  ],

  callbacks: {
    // Extend JWT token with user data
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.email = user.email;
      }
      return token;
    },

    // Extend session with data from JWT
    async session({ session, token }) {
      if (session.user && token) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
        session.user.email = token.email as string;
      }
      return session;
    },

    // Handle redirects after sign-in
    async redirect({ url, baseUrl }) {
      // Allow relative URLs
      if (url.startsWith("/")) {
        return `${baseUrl}${url}`;
      }

      // Allow same-origin URLs
      if (new URL(url).origin === baseUrl) {
        return url;
      }

      // Default to base URL (home)
      return baseUrl;
    },
  },

  events: {
    // Auto-verify email for new Google users
    async signIn({ user, account, isNewUser }) {
      if (isNewUser && account?.provider === "google") {
        await prisma.user.update({
          where: { id: user.id },
          data: { emailVerified: new Date() },
        });
      }
    },
  },

  debug: process.env.NODE_ENV === "development",
};

// Helper to get session on server components
export const getServerAuthSession = () => getServerSession(authOptions);

// Extend NextAuth types
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: string;
    };
  }

  interface User {
    role: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: string;
  }
}
```

## 📄 lib\constants.ts
```typescript
export const ROLES = {
  ADMIN: "ADMIN",
  INSTRUCTOR: "INSTRUCTOR",
  STUDENT: "STUDENT",
} as const;

export const APP_NAME = "AI Learning Platform";
export const DEFAULT_AVATAR = "/default-avatar.png";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
```

## 📄 lib\email.ts
```typescript
// // lib/email.ts - for the production-ready email sending utility
// import { Resend } from "resend";

// const resend = new Resend(process.env.RESEND_API_KEY);

// interface EmailOptions {
//   to: string;
//   subject: string;
//   html: string;
//   from?: string;
// }

// export async function sendEmail(options: EmailOptions) {
//   const { to, subject, html, from = "noreply@yourlms.com" } = options;

//   try {
//     await resend.emails.send({
//       from,
//       to,
//       subject,
//       html,
//     });
//   } catch (error) {
//     console.error("Email sending error:", error);
//     throw error;
//   }
// }

// lib/email.ts - TEMPORARY TEST VERSION
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  from?: string;
}

export async function sendEmail(options: EmailOptions) {
  const { to, subject, html, from = "LMS Platform <onboarding@resend.dev>" } = options;

  // FORCE send to your Resend email only (for testing)
  const testRecipient = "mdabdussamad33@gmail.com"; // ← Change to your Resend email

  console.log("📧 TEST EMAIL WOULD BE SENT TO:", testRecipient);
  console.log("Subject:", subject);
  console.log("Preview URL will appear in Resend dashboard");

  try {
    const { data, error } = await resend.emails.send({
      from: "LMS Test <onboarding@resend.dev>", // Resend allows this in sandbox
      to: testRecipient, // Force your email
      subject,
      html,
    });

    if (error) {
      console.error("Resend error:", error);
      return { error };
    }

    console.log("✅ Email sent! Check: https://resend.com/emails");
    return data;
  } catch (error) {
    console.error("Failed to send email:", error);
    throw error;
  }
}
```

## 📄 lib\env.ts
```typescript
// // lib/env.ts
import { z } from "zod";

const envSchema = z.object({
  // Core
  DATABASE_URL: z.string().url(),
  NEXTAUTH_SECRET: z.string().min(32),
  NEXTAUTH_URL: z.string().url(),
  NEXT_PUBLIC_APP_URL: z.string().url(),
  
  // Auth
  GOOGLE_CLIENT_ID: z.string().nonempty(),        
  GOOGLE_CLIENT_SECRET: z.string().nonempty(),
  
  // Email
  RESEND_API_KEY: z.string().nonempty(),
  EMAIL_SERVER: z.string().url(),
  EMAIL_FROM: z.string().email(),
  
  // Cache
  REDIS_URL: z.string().url(),
  
  // Monitoring
  SENTRY_DSN: z.string().url(),
  SENTRY_AUTH_TOKEN: z.string().nonempty(),
  
  // Uploads
  UPLOADTHING_SECRET: z.string().nonempty(),
  UPLOADTHING_APP_ID: z.string().nonempty(),
  UPLOADTHING_TOKEN: z.string().nonempty(),
  NEXT_PUBLIC_UPLOADTHING_URL: z.string().url(),
  
  // AI
  GOOGLE_GENERATIVE_AI_API_KEY: z.string().nonempty(),
  
  // Payments
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: z.string().regex(/^pk_/),
  STRIPE_SECRET_KEY: z.string().regex(/^sk_/),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
});

declare global {
  namespace NodeJS {
    interface ProcessEnv extends z.infer<typeof envSchema> {}
  }
}

export const env = envSchema.parse(process.env);
```

## 📄 lib\file-utils.ts
```typescript
// lib/file-utils.ts
import { UTApi } from "uploadthing/server";

const utapi = new UTApi();

/**
 * Delete one or multiple files from UploadThing
 */
export async function deleteFiles(fileKeys: string | string[]) {
  try {
    const keys = Array.isArray(fileKeys) ? fileKeys : [fileKeys];
    const result = await utapi.deleteFiles(keys);
    return { success: true, result };
  } catch (error) {
    console.error("Failed to delete files:", error);
    return { success: false, error };
  }
}

/**
 * Rename a file
 */
export async function renameFile(fileKey: string, newName: string) {
  try {
    const result = await utapi.renameFiles([{ fileKey, newName }]);
    return { success: true, result };
  } catch (error) {
    console.error("Failed to rename file:", error);
    return { success: false, error };
  }
}

/**
 * Get a temporary signed URL for a file (expires after specified time)
 */
export async function getSignedUrl(
  fileKey: string,
  expiresInSeconds: number = 3600, // default 1 hour
) {
  try {
    const url = await utapi.getSignedURL(fileKey, {
      expiresIn: expiresInSeconds,
    });
    return { success: true, url };
  } catch (error) {
    console.error("Failed to get signed URL:", error);
    return { success: false, error };
  }
}

/**
 * List uploaded files (only available on paid plans)
 */
export async function listFiles(options?: { limit?: number; offset?: number }) {
  try {
    // Type guard — listFiles only exists on paid plans
    if (typeof (utapi as any).listFiles === "function") {
      const result = await (utapi as any).listFiles(options);
      return { success: true, result };
    }
    return { success: false, error: "listFiles not available on your plan" };
  } catch (error) {
    console.error("Failed to list files:", error);
    return { success: false, error };
  }
}
```

## 📄 lib\logger.ts
```typescript
// lib/logger.ts
import winston from "winston";
import path from "path";

const logDir = "logs";

const logger = winston.createLogger({
  level: process.env.NODE_ENV === "production" ? "info" : "debug",
  format: winston.format.combine(
    winston.format.timestamp({
      format: "YYYY-MM-DD HH:mm:ss",
    }),
    winston.format.errors({ stack: true }),
    winston.format.splat(),
    winston.format.json(),
  ),
  defaultMeta: { service: "lms-platform" },
  transports: [
    // Write all logs with level `error` and below to `error.log`
    new winston.transports.File({
      filename: path.join(logDir, "error.log"),
      level: "error",
    }),

    // Write all logs with level `info` and below to `combined.log`
    new winston.transports.File({
      filename: path.join(logDir, "combined.log"),
    }),

    // Write audit logs to separate file
    new winston.transports.File({
      filename: path.join(logDir, "audit.log"),
      level: "audit",
    }),
  ],
});

// If we're not in production, log to console as well
if (process.env.NODE_ENV !== "production") {
  logger.add(
    new winston.transports.Console({
      format: winston.format.combine(winston.format.colorize(), winston.format.simple()),
    }),
  );
}

// Audit logging function
export function auditLog(action: string, userId: string, details: any = {}) {
  logger.log("audit", {
    action,
    userId,
    timestamp: new Date().toISOString(),
    ...details,
  });
}

export default logger;
```

## 📄 lib\notifications.ts
```typescript
// lib/notifications.ts
import { Resend } from "resend";
import Pusher from "pusher";
import { prisma } from "@/lib/prisma";
import logger from "@/lib/logger";

const resend = new Resend(process.env.RESEND_API_KEY);

// Initialize Pusher server-side
const pusher = new Pusher({
  appId: process.env.PUSHER_APP_ID!,
  key: process.env.NEXT_PUBLIC_PUSHER_KEY!,
  secret: process.env.PUSHER_SECRET!,
  cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
  useTLS: true,
});

export async function sendWelcomeEmail(user: { id: string; email: string; name?: string | null }) {
  try {
    await resend.emails.send({
      from: "LearnHub <no-reply@yourdomain.com>",
      to: user.email,
      subject: "Welcome to LearnHub LMS! 🎉",
      html: `
        <h1>Hello ${user.name || "Learner"}!</h1>
        <p>Your account is ready. Start exploring courses today!</p>
        <a href="${process.env.NEXT_PUBLIC_APP_URL}" style="background:#3b82f6;color:white;padding:12px 24px;text-decoration:none;border-radius:6px;">Browse Courses</a>
      `,
    });

    const notification = {
      id: crypto.randomUUID(),
      type: "welcome",
      title: "Welcome aboard!",
      message: "Your account is active. Start exploring courses now!",
      read: false,
      url: "/",
      createdAt: new Date().toISOString(),
    };

    await prisma.notification.create({
      data: { ...notification, userId: user.id },
    });

    // Real-time push via Pusher
    await pusher.trigger(`private-user-${user.id}`, "new-notification", notification);

    logger.info(`Welcome sent to ${user.email}`);
  } catch (err) {
    logger.error("Welcome notification failed:", err);
  }
}

export async function sendEnrollmentEmail(
  userId: string,
  email: string,
  courseTitle: string,
  courseId: string
) {
  try {
    await resend.emails.send({
      from: "LearnHub <no-reply@yourdomain.com>",
      to: email,
      subject: `You're enrolled in "${courseTitle}"! 📚`,
      html: `
        <h1>Congratulations!</h1>
        <p>You are now enrolled in <strong>${courseTitle}</strong>.</p>
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/learn/${courseId}" style="background:#10b981;color:white;padding:12px 24px;text-decoration:none;border-radius:6px;">Start Course</a>
      `,
    });

    const notification = {
      id: crypto.randomUUID(),
      type: "enrollment",
      title: "New Enrollment",
      message: `You've joined "${courseTitle}"`,
      read: false,
      url: `/learn/${courseId}`,
      createdAt: new Date().toISOString(),
    };

    await prisma.notification.create({
      data: { ...notification, userId },
    });

    await pusher.trigger(`private-user-${userId}`, "new-notification", notification);

    logger.info(`Enrollment notification sent for course ${courseId}`);
  } catch (err) {
    logger.error("Enrollment notification failed:", err);
  }
}

export async function sendCertificateEmail(
  userId: string,
  email: string,
  courseTitle: string,
  certificateUrl: string
) {
  try {
    await resend.emails.send({
      from: "LearnHub <no-reply@yourdomain.com>",
      to: email,
      subject: `🎓 Your Certificate for "${courseTitle}" is Ready!`,
      html: `
        <h1>Congratulations!</h1>
        <p>You've completed <strong>${courseTitle}</strong>!</p>
        <a href="${certificateUrl}" style="background:#f59e0b;color:white;padding:12px 24px;text-decoration:none;border-radius:6px;">Download Certificate</a>
      `,
    });

    const notification = {
      id: crypto.randomUUID(),
      type: "certificate",
      title: "Certificate Ready!",
      message: `Download your "${courseTitle}" certificate now`,
      read: false,
      url: certificateUrl,
      createdAt: new Date().toISOString(),
    };

    await prisma.notification.create({
      data: { ...notification, userId },
    });

    await pusher.trigger(`private-user-${userId}`, "new-notification", notification);

    logger.info(`Certificate notification sent for ${userId}`);
  } catch (err) {
    logger.error("Certificate notification failed:", err);
  }
}
```

## 📄 lib\persistStorage.ts
```typescript
// lib/persistStorage.ts (new file)
import createWebStorage from "redux-persist/lib/storage/createWebStorage";

const createNoopStorage = () => {
  return {
    getItem(_key: string) {
      return Promise.resolve(null);
    },
    setItem(_key: string, value: string) {
      return Promise.resolve(value);
    },
    removeItem(_key: string) {
      return Promise.resolve();
    },
  };
};

export default typeof window !== "undefined"
  ? createWebStorage("session") // or "local"
  : createNoopStorage();
```

## 📄 lib\prisma.ts
```typescript
// lib/prisma.ts
import { PrismaClient } from "@prisma/client";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? [] : ["query"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
```

## 📄 lib\uploadthing-components.ts
```typescript
// lib/uploadthing-components.ts
import { generateUploadButton, generateUploadDropzone } from "@uploadthing/react";

import type { OurFileRouter } from "./uploadthing";

export const UploadButton = generateUploadButton<OurFileRouter>();
export const UploadDropzone = generateUploadDropzone<OurFileRouter>();
```

## 📄 lib\uploadthing.ts
```typescript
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
```

## 📄 lib\utils.ts
```typescript
// lib/utils.ts
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours > 0) {
    return `${hours}h ${mins}m`;
  }
  return `${mins}m`;
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/--+/g, "-")
    .trim();
}
```

## 📄 lib\validation.ts
```typescript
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
```

## 📄 lib\verify-role.ts
```typescript
export function verifyRole(session: any, allowedRoles: string[]) {
  if (!session || !allowedRoles.includes(session.user.role)) {
    throw new Error("Unauthorized");
  }
}
```

## 📄 logs\audit.log
```log

```

## 📄 logs\combined.log
```log
{"level":"error","message":"Course creation error: Validation failed: thumbnail: Invalid input: expected string, received undefined","service":"lms-platform","stack":"Error: Validation failed: thumbnail: Invalid input: expected string, received undefined\n    at validateRequest (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\.next\\dev\\server\\chunks\\[root-of-the-server]__6f08eeb6._.js:360:19)\n    at process.processTicksAndRejections (node:internal/process/task_queues:103:5)\n    at async POST (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\.next\\dev\\server\\chunks\\[root-of-the-server]__6f08eeb6._.js:652:31)\n    at async AppRouteRouteModule.do (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\compiled\\next-server\\app-route-turbo.runtime.dev.js:5:37866)\n    at async AppRouteRouteModule.handle (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\compiled\\next-server\\app-route-turbo.runtime.dev.js:5:45156)\n    at async responseGenerator (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\.next\\dev\\server\\chunks\\node_modules_next_ec53621a._.js:16029:38)\n    at async AppRouteRouteModule.handleResponse (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\compiled\\next-server\\app-route-turbo.runtime.dev.js:1:187713)\n    at async handleResponse (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\.next\\dev\\server\\chunks\\node_modules_next_ec53621a._.js:16092:32)\n    at async Module.handler (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\.next\\dev\\server\\chunks\\node_modules_next_ec53621a._.js:16143:13)\n    at async DevServer.renderToResponseWithComponentsImpl (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\base-server.js:1422:9)\n    at async DevServer.renderPageComponent (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\base-server.js:1474:24)\n    at async DevServer.renderToResponseImpl (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\base-server.js:1524:32)\n    at async DevServer.pipeImpl (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\base-server.js:1018:25)\n    at async NextNodeServer.handleCatchallRenderRequest (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\next-server.js:395:17)\n    at async DevServer.handleRequestImpl (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\base-server.js:909:17)\n    at async C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\dev\\next-dev-server.js:387:20\n    at async Span.traceAsyncFn (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\trace\\trace.js:157:20)\n    at async DevServer.handleRequest (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\dev\\next-dev-server.js:383:24)\n    at async invokeRender (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\lib\\router-server.js:248:21)\n    at async handleRequest (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\lib\\router-server.js:447:24)\n    at async requestHandlerImpl (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\lib\\router-server.js:496:13)\n    at async Server.requestListener (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\lib\\start-server.js:228:13)","timestamp":"2026-01-08 17:14:18"}
{"level":"error","message":"Course creation error: Validation failed: thumbnail: Invalid input: expected string, received undefined","service":"lms-platform","stack":"Error: Validation failed: thumbnail: Invalid input: expected string, received undefined\n    at validateRequest (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\.next\\dev\\server\\chunks\\[root-of-the-server]__6f08eeb6._.js:369:19)\n    at process.processTicksAndRejections (node:internal/process/task_queues:103:5)\n    at async POST (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\.next\\dev\\server\\chunks\\[root-of-the-server]__6f08eeb6._.js:661:31)\n    at async AppRouteRouteModule.do (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\compiled\\next-server\\app-route-turbo.runtime.dev.js:5:37866)\n    at async AppRouteRouteModule.handle (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\compiled\\next-server\\app-route-turbo.runtime.dev.js:5:45156)\n    at async responseGenerator (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\.next\\dev\\server\\chunks\\node_modules_next_ec53621a._.js:16029:38)\n    at async AppRouteRouteModule.handleResponse (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\compiled\\next-server\\app-route-turbo.runtime.dev.js:1:187713)\n    at async handleResponse (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\.next\\dev\\server\\chunks\\node_modules_next_ec53621a._.js:16092:32)\n    at async Module.handler (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\.next\\dev\\server\\chunks\\node_modules_next_ec53621a._.js:16143:13)\n    at async DevServer.renderToResponseWithComponentsImpl (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\base-server.js:1422:9)\n    at async DevServer.renderPageComponent (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\base-server.js:1474:24)\n    at async DevServer.renderToResponseImpl (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\base-server.js:1524:32)\n    at async DevServer.pipeImpl (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\base-server.js:1018:25)\n    at async NextNodeServer.handleCatchallRenderRequest (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\next-server.js:395:17)\n    at async DevServer.handleRequestImpl (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\base-server.js:909:17)\n    at async C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\dev\\next-dev-server.js:387:20\n    at async Span.traceAsyncFn (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\trace\\trace.js:157:20)\n    at async DevServer.handleRequest (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\dev\\next-dev-server.js:383:24)\n    at async invokeRender (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\lib\\router-server.js:248:21)\n    at async handleRequest (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\lib\\router-server.js:447:24)\n    at async requestHandlerImpl (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\lib\\router-server.js:496:13)\n    at async Server.requestListener (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\lib\\start-server.js:226:13)","timestamp":"2026-01-14 03:15:24"}
```

## 📄 logs\error.log
```log
{"level":"error","message":"Course creation error: Validation failed: thumbnail: Invalid input: expected string, received undefined","service":"lms-platform","stack":"Error: Validation failed: thumbnail: Invalid input: expected string, received undefined\n    at validateRequest (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\.next\\dev\\server\\chunks\\[root-of-the-server]__6f08eeb6._.js:360:19)\n    at process.processTicksAndRejections (node:internal/process/task_queues:103:5)\n    at async POST (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\.next\\dev\\server\\chunks\\[root-of-the-server]__6f08eeb6._.js:652:31)\n    at async AppRouteRouteModule.do (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\compiled\\next-server\\app-route-turbo.runtime.dev.js:5:37866)\n    at async AppRouteRouteModule.handle (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\compiled\\next-server\\app-route-turbo.runtime.dev.js:5:45156)\n    at async responseGenerator (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\.next\\dev\\server\\chunks\\node_modules_next_ec53621a._.js:16029:38)\n    at async AppRouteRouteModule.handleResponse (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\compiled\\next-server\\app-route-turbo.runtime.dev.js:1:187713)\n    at async handleResponse (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\.next\\dev\\server\\chunks\\node_modules_next_ec53621a._.js:16092:32)\n    at async Module.handler (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\.next\\dev\\server\\chunks\\node_modules_next_ec53621a._.js:16143:13)\n    at async DevServer.renderToResponseWithComponentsImpl (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\base-server.js:1422:9)\n    at async DevServer.renderPageComponent (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\base-server.js:1474:24)\n    at async DevServer.renderToResponseImpl (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\base-server.js:1524:32)\n    at async DevServer.pipeImpl (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\base-server.js:1018:25)\n    at async NextNodeServer.handleCatchallRenderRequest (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\next-server.js:395:17)\n    at async DevServer.handleRequestImpl (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\base-server.js:909:17)\n    at async C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\dev\\next-dev-server.js:387:20\n    at async Span.traceAsyncFn (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\trace\\trace.js:157:20)\n    at async DevServer.handleRequest (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\dev\\next-dev-server.js:383:24)\n    at async invokeRender (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\lib\\router-server.js:248:21)\n    at async handleRequest (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\lib\\router-server.js:447:24)\n    at async requestHandlerImpl (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\lib\\router-server.js:496:13)\n    at async Server.requestListener (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\lib\\start-server.js:228:13)","timestamp":"2026-01-08 17:14:18"}
{"level":"error","message":"Course creation error: Validation failed: thumbnail: Invalid input: expected string, received undefined","service":"lms-platform","stack":"Error: Validation failed: thumbnail: Invalid input: expected string, received undefined\n    at validateRequest (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\.next\\dev\\server\\chunks\\[root-of-the-server]__6f08eeb6._.js:369:19)\n    at process.processTicksAndRejections (node:internal/process/task_queues:103:5)\n    at async POST (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\.next\\dev\\server\\chunks\\[root-of-the-server]__6f08eeb6._.js:661:31)\n    at async AppRouteRouteModule.do (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\compiled\\next-server\\app-route-turbo.runtime.dev.js:5:37866)\n    at async AppRouteRouteModule.handle (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\compiled\\next-server\\app-route-turbo.runtime.dev.js:5:45156)\n    at async responseGenerator (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\.next\\dev\\server\\chunks\\node_modules_next_ec53621a._.js:16029:38)\n    at async AppRouteRouteModule.handleResponse (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\compiled\\next-server\\app-route-turbo.runtime.dev.js:1:187713)\n    at async handleResponse (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\.next\\dev\\server\\chunks\\node_modules_next_ec53621a._.js:16092:32)\n    at async Module.handler (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\.next\\dev\\server\\chunks\\node_modules_next_ec53621a._.js:16143:13)\n    at async DevServer.renderToResponseWithComponentsImpl (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\base-server.js:1422:9)\n    at async DevServer.renderPageComponent (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\base-server.js:1474:24)\n    at async DevServer.renderToResponseImpl (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\base-server.js:1524:32)\n    at async DevServer.pipeImpl (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\base-server.js:1018:25)\n    at async NextNodeServer.handleCatchallRenderRequest (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\next-server.js:395:17)\n    at async DevServer.handleRequestImpl (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\base-server.js:909:17)\n    at async C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\dev\\next-dev-server.js:387:20\n    at async Span.traceAsyncFn (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\trace\\trace.js:157:20)\n    at async DevServer.handleRequest (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\dev\\next-dev-server.js:383:24)\n    at async invokeRender (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\lib\\router-server.js:248:21)\n    at async handleRequest (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\lib\\router-server.js:447:24)\n    at async requestHandlerImpl (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\lib\\router-server.js:496:13)\n    at async Server.requestListener (C:\\Users\\Noman\\Desktop\\LMS\\Nextjs\\lms-platform\\node_modules\\next\\dist\\server\\lib\\start-server.js:226:13)","timestamp":"2026-01-14 03:15:24"}
```

## 📄 next-env.d.ts
```typescript
/// <reference types="next" />
/// <reference types="next/image-types/global" />
import "./.next/dev/types/routes.d.ts";

// NOTE: This file should not be edited
// see https://nextjs.org/docs/app/api-reference/config/typescript for more information.
```

## 📄 next.config.mjs
```mjs
// next.config.mjs
/** @type {import('next').NextConfig} */
import { withSentryConfig } from "@sentry/nextjs";

const nextConfig = {
  reactStrictMode: false,
  compress: true,

  // Image optimization (remote patterns)
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "**" }, // wildcard for flexibility (careful in prod)
      { protocol: "https", hostname: "utfs.io" }, // Uploadthing
    ],
  },

  // Security headers (your existing ones are excellent — kept)
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },

  // Optional modern features (remove experimental.serverActions)
  experimental: {
    optimizePackageImports: ["lucide-react"],   
  },
};

// Wrap with Sentry for sourcemaps & error tracking
export default withSentryConfig(nextConfig, {
  silent: true, // hides sourcemap upload logs
});
```

## 📄 package.json
```json
{
  "name": "lms-platform",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "export:auto": "node scripts/export-js-project.js --watch --src-only --ai",
    "db:seed": "npx tsx prisma/seed.ts",
    "db:push": "npx prisma db push",
    "db:studio": "npx prisma studio"
  },
  "prisma": {
    "seed": "npx tsx prisma/seed.ts"
  },
  "dependencies": {
    "@ai-sdk/google": "^3.0.2",
    "@ai-sdk/react": "^3.0.6",
    "@auth/core": "^0.34.3",
    "@auth/prisma-adapter": "^2.11.1",
    "@dnd-kit/core": "^6.3.1",
    "@dnd-kit/sortable": "^10.0.0",
    "@dnd-kit/utilities": "^3.2.2",
    "@google/generative-ai": "^0.24.1",
    "@googlemaps/js-api-loader": "^2.0.2",
    "@hookform/resolvers": "^5.2.2",
    "@prisma/client": "^5.17.0",
    "@radix-ui/react-avatar": "^1.1.11",
    "@radix-ui/react-checkbox": "^1.3.3",
    "@radix-ui/react-dialog": "^1.1.15",
    "@radix-ui/react-dropdown-menu": "^2.1.16",
    "@radix-ui/react-label": "^2.1.8",
    "@radix-ui/react-popover": "^1.1.15",
    "@radix-ui/react-progress": "^1.1.8",
    "@radix-ui/react-radio-group": "^1.3.8",
    "@radix-ui/react-scroll-area": "^1.2.10",
    "@radix-ui/react-select": "^2.2.6",
    "@radix-ui/react-slider": "^1.3.6",
    "@radix-ui/react-slot": "^1.2.4",
    "@radix-ui/react-switch": "^1.2.6",
    "@radix-ui/react-tabs": "^1.1.13",
    "@radix-ui/react-toast": "^1.2.15",
    "@reduxjs/toolkit": "^2.11.2",
    "@sentry/nextjs": "^10.32.1",
    "@stripe/react-stripe-js": "^5.4.1",
    "@stripe/stripe-js": "^8.6.0",
    "@tailwindcss/forms": "^0.5.11",
    "@tanstack/react-table": "^8.21.3",
    "@testing-library/react": "^16.3.1",
    "@uploadthing/react": "^7.3.3",
    "ai": "^6.0.6",
    "axios": "^1.13.2",
    "bcryptjs": "^3.0.3",
    "chart.js": "^4.5.1",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "date-fns": "^4.1.0",
    "geist": "^1.5.1",
    "lucide-react": "^0.562.0",
    "next": "^16.1.1",
    "next-auth": "^4.24.13",
    "next-themes": "^0.4.6",
    "pdf-lib": "^1.17.1",
    "prisma": "^5.17.0",
    "pusher": "^5.3.2",
    "pusher-js": "^8.4.0",
    "react": "18.3.1",
    "react-beautiful-dnd": "^13.1.1",
    "react-chartjs-2": "^5.3.1",
    "react-dom": "18.3.1",
    "react-hook-form": "^7.69.0",
    "react-player": "2.16",
    "react-redux": "^9.2.0",
    "recharts": "^3.6.0",
    "redux-persist": "^6.0.0",
    "resend": "^6.6.0",
    "sonner": "^2.0.7",
    "stripe": "^20.1.0",
    "tailwind-merge": "^3.4.0",
    "uploadthing": "^7.7.4",
    "uuid": "^13.0.0",
    "winston": "^3.19.0",
    "zod": "^4.3.5"
  },
  "devDependencies": {
    "@eslint/js": "^9.39.2",
    "@next/eslint-plugin-next": "^16.1.1",
    "@testing-library/jest-dom": "^6.9.1",
    "@types/jest": "^30.0.0",
    "@types/node": "^25.0.3",
    "@types/react": "^19.2.7",
    "@types/react-beautiful-dnd": "^13.1.8",
    "@types/react-redux": "^7.1.34",
    "@typescript-eslint/parser": "^8.52.0",
    "@uploadthing/eslint-plugin": "^0.1.0",
    "autoprefixer": "^10.4.23",
    "eslint": "^9.39.2",
    "eslint-config-next": "^16.1.1",
    "eslint-plugin-react-hooks": "^7.0.1",
    "globals": "^17.0.0",
    "husky": "^9.1.7",
    "lint-staged": "^16.2.7",
    "postcss": "^8.5.6",
    "tailwindcss": "^3.4.14",
    "tailwindcss-animate": "^1.0.7",
    "ts-node": "^10.9.2",
    "tsx": "^4.19.1",
    "typescript": "^5.9.3"
  },
  "description": "Next.js 16 + Prisma (MongoDB) LMS Platform",
  "main": "postcss.config.mjs",
  "directories": {
    "lib": "lib"
  },
  "repository": {
    "type": "git",
    "url": "git+https://github.com/mdabdussamad/lms-platform.git"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "bugs": {
    "url": "https://github.com/mdabdussamad/lms-platform/issues"
  },
  "homepage": "https://github.com/mdabdussamad/lms-platform#readme"
}
```

## 📄 postcss.config.js
```javascript
// postcss.config.js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

## 📄 prisma\schema.prisma
```prisma
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "mongodb"
  url      = env("DATABASE_URL")
}

model User {
  id            String    @id @default(auto()) @map("_id") @db.ObjectId
  name          String?
  email         String    @unique
  password      String?
  role          Role      @default(STUDENT)
  image         String?
  emailVerified DateTime?
  isActive      Boolean   @default(true)
  bio           String?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  // Relations
  courses           Course[]           @relation("InstructorCourses")
  enrollments       Enrollment[]
  reviews           Review[]
  instructorProfile InstructorProfile?
  certificates      Certificate[]
  progress          Progress[]
  notifications     Notification[]     @relation("UserNotifications")

  @@index([role]) // keep this - it's on role, not email
}

model VerificationToken {
  id         String   @id @default(auto()) @map("_id") @db.ObjectId
  identifier String
  token      String   @unique
  expires    DateTime

  @@unique([identifier, token])
}

model PasswordResetToken {
  id         String   @id @default(auto()) @map("_id") @db.ObjectId
  identifier String
  token      String   @unique
  expires    DateTime

  @@unique([identifier, token])
}

model Notification {
  id        String   @id @default(auto()) @map("_id") @db.ObjectId
  userId    String   @db.ObjectId
  user      User     @relation("UserNotifications", fields: [userId], references: [id], onDelete: Cascade)
  type      String
  title     String
  message   String
  data      Json?
  read      Boolean  @default(false)
  url       String?
  createdAt DateTime @default(now())

  @@index([userId])
  @@index([read])
  @@index([createdAt(sort: Desc)])
}

model InstructorProfile {
  id          String   @id @default(auto()) @map("_id") @db.ObjectId
  userId      String   @unique @db.ObjectId
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  bio         String?
  expertise   String[] @default([])
  socialLinks Json?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  // Removed duplicate @@index([userId])
}

model Course {
  id               String  @id @default(auto()) @map("_id") @db.ObjectId
  title            String
  description      String
  price            Float   @default(0)
  category         String  @default("Uncategorized")
  thumbnail        String?
  published        Boolean @default(false)
  level            String  @default("beginner")
  language         String  @default("English")
  featured         Boolean @default(false)
  averageRating    Float   @default(0)
  totalRatings     Int     @default(0)
  enrolledStudents Int     @default(0)
  totalDuration    Int     @default(0)

  prerequisites String[] @default([])
  objectives    String[] @default([])

  instructor   User?   @relation("InstructorCourses", fields: [instructorId], references: [id], onDelete: SetNull)
  instructorId String? @db.ObjectId

  archived Boolean @default(false)

  lessons      Lesson[]
  enrollments  Enrollment[]
  resources    Resource[]
  reviews      Review[]
  certificates Certificate[]
  progress     Progress[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([published])
  @@index([category])
  @@index([price])
  @@index([instructorId])
  @@index([level])
  @@index([featured])
  @@index([createdAt(sort: Desc)])
}

model Lesson {
  id          String  @id @default(auto()) @map("_id") @db.ObjectId
  title       String
  videoUrl    String?
  duration    Int?
  order       Int     @default(0)
  description String?
  content     String?
  course      Course  @relation(fields: [courseId], references: [id], onDelete: Cascade)
  courseId    String  @db.ObjectId
  published   Boolean @default(false)

  quizzes  Quiz[]
  progress Progress[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([courseId])
  @@index([order])
  @@index([published])
}

model Quiz {
  id    String  @id @default(auto()) @map("_id") @db.ObjectId
  title String?

  lesson   Lesson @relation(fields: [lessonId], references: [id], onDelete: Cascade)
  lessonId String @db.ObjectId

  questions QuizQuestion[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([lessonId])
}

model QuizQuestion {
  id     String @id @default(auto()) @map("_id") @db.ObjectId
  quiz   Quiz   @relation(fields: [quizId], references: [id], onDelete: Cascade)
  quizId String @db.ObjectId

  questionText String
  options      String[]
  correctIndex Int
  explanation  String?

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([quizId])
}

model Resource {
  id        String   @id @default(auto()) @map("_id") @db.ObjectId
  title     String
  type      String
  url       String
  size      Int?
  course    Course   @relation(fields: [courseId], references: [id], onDelete: Cascade)
  courseId  String   @db.ObjectId
  createdAt DateTime @default(now())

  @@index([courseId])
}

model Enrollment {
  id       String @id @default(auto()) @map("_id") @db.ObjectId
  user     User   @relation(fields: [userId], references: [id], onDelete: Cascade)
  userId   String @db.ObjectId
  course   Course @relation(fields: [courseId], references: [id], onDelete: Cascade)
  courseId String @db.ObjectId

  progress         Float    @default(0)
  completedLessons String[]

  pricePaid         Float?
  paymentIntentId   String?
  instructorEarning Float?
  platformFee       Float?

  enrolledAt     DateTime @default(now())
  lastAccessedAt DateTime @updatedAt
  updatedAt      DateTime @updatedAt

  @@unique([userId, courseId])
  @@index([userId])
  @@index([courseId])
  @@index([enrolledAt])
}

model Review {
  id        String   @id @default(auto()) @map("_id") @db.ObjectId
  rating    Int
  comment   String?
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  userId    String   @db.ObjectId
  course    Course   @relation(fields: [courseId], references: [id], onDelete: Cascade)
  courseId  String   @db.ObjectId
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@unique([userId, courseId])
  @@index([courseId])
  @@index([rating])
}

model Certificate {
  id            String    @id @default(auto()) @map("_id") @db.ObjectId
  user          User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  userId        String    @db.ObjectId
  course        Course    @relation(fields: [courseId], references: [id], onDelete: Cascade)
  courseId      String    @db.ObjectId
  certificateId String?
  issuedAt      DateTime  @default(now())
  downloadUrl   String?
  expiresAt     DateTime?

  @@unique([userId, courseId])
  @@index([userId])
  @@index([courseId])
}

model Progress {
  id          String    @id @default(auto()) @map("_id") @db.ObjectId
  completed   Boolean   @default(false)
  watchedTime Int       @default(0)
  lastWatched DateTime?
  notes       String?

  user   User   @relation(fields: [userId], references: [id], onDelete: Cascade)
  lesson Lesson @relation(fields: [lessonId], references: [id], onDelete: Cascade)
  course Course @relation(fields: [courseId], references: [id], onDelete: Cascade)

  userId   String @db.ObjectId
  lessonId String @db.ObjectId
  courseId String @db.ObjectId

  @@unique([userId, lessonId])
  @@index([userId, courseId])
}

model Testimonial {
  id        String   @id @default(auto()) @map("_id") @db.ObjectId
  name      String
  role      String
  content   String
  rating    Int      @default(5)
  avatar    String?
  approved  Boolean  @default(false)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([approved])
  @@index([rating])
}

enum Role {
  STUDENT
  INSTRUCTOR
  ADMIN
}
```

## 📄 prisma\seed.ts
```typescript
// prisma/seed.ts
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting safe seeding (no deletion of existing data)...");

  try {
    // ── 1. Users ─────────────────────────────────────────────────────────────
    console.log("👤 Creating users...");

    // Admin
    let admin = await prisma.user.findFirst({
      where: { email: "admin@learnhub.com" },
    });

    if (!admin) {
      admin = await prisma.user.create({
        data: {
          name: "Admin User",
          email: "admin@learnhub.com",
          password: await bcrypt.hash("admin123", 10),
          role: "ADMIN",
          emailVerified: new Date(),
          isActive: true,
        },
      });
      console.log("Admin created");
    }

    // Instructor 1
    let instructor1 = await prisma.user.findFirst({
      where: { email: "john@learnhub.com" },
    });

    if (!instructor1) {
      instructor1 = await prisma.user.create({
        data: {
          name: "John Instructor",
          email: "john@learnhub.com",
          password: await bcrypt.hash("instructor123", 10),
          role: "INSTRUCTOR",
          emailVerified: new Date(),
          isActive: true,
          bio: "Experienced full-stack developer & educator",
          instructorProfile: {
            create: {
              bio: "Passionate about teaching React, Next.js, TypeScript & Node.js",
              expertise: ["React", "Next.js", "TypeScript", "Node.js", "Prisma", "Tailwind"],
              socialLinks: {
                twitter: "https://twitter.com/john_dev",
                github: "https://github.com/john-dev",
                linkedin: "https://linkedin.com/in/john-dev",
              },
            },
          },
        },
      });
      console.log("Instructor 1 created");
    }

    // Instructor 2
    let instructor2 = await prisma.user.findFirst({
      where: { email: "sarah@learnhub.com" },
    });

    if (!instructor2) {
      instructor2 = await prisma.user.create({
        data: {
          name: "Sarah Designer",
          email: "sarah@learnhub.com",
          password: await bcrypt.hash("instructor123", 10),
          role: "INSTRUCTOR",
          emailVerified: new Date(),
          isActive: true,
          bio: "UI/UX designer with 8+ years experience",
          instructorProfile: {
            create: {
              bio: "Teaching modern design systems & Figma mastery",
              expertise: ["Figma", "UI/UX", "Tailwind CSS", "Design Systems"],
              socialLinks: {
                twitter: "https://twitter.com/sarah_design",
                dribbble: "https://dribbble.com/sarah-design",
              },
            },
          },
        },
      });
      console.log("Instructor 2 created");
    }

    // Student 1
    let student1 = await prisma.user.findFirst({
      where: { email: "student1@learnhub.com" },
    });

    if (!student1) {
      student1 = await prisma.user.create({
        data: {
          name: "Alex Learner",
          email: "student1@learnhub.com",
          password: await bcrypt.hash("student123", 10),
          role: "STUDENT",
          emailVerified: new Date(),
          isActive: true,
        },
      });
      console.log("Student 1 created");
    }

    // Student 2
    let student2 = await prisma.user.findFirst({
      where: { email: "student2@learnhub.com" },
    });

    if (!student2) {
      student2 = await prisma.user.create({
        data: {
          name: "Maria Student",
          email: "student2@learnhub.com",
          password: await bcrypt.hash("student123", 10),
          role: "STUDENT",
          emailVerified: new Date(),
          isActive: true,
        },
      });
      console.log("Student 2 created");
    }

    console.log("Users ready");

    // ── 2. Courses ───────────────────────────────────────────────────────────
    console.log("📚 Creating sample courses...");

    let course1 = await prisma.course.findFirst({
      where: { title: "Complete React & Next.js 2026" },
    });

    if (!course1) {
      course1 = await prisma.course.create({
        data: {
          title: "Complete React & Next.js 2026",
          description: "Master modern frontend with React, Next.js App Router, TypeScript, Prisma, Tailwind, and deployment.",
          price: 79.99,
          category: "Web Development",
          thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
          published: true,
          level: "intermediate",
          language: "English",
          prerequisites: ["JavaScript basics", "HTML & CSS"],
          objectives: ["Build full-stack apps", "Master App Router", "Authentication & payments", "SEO & deployment"],
          instructorId: instructor1.id,
        },
      });
      console.log("Course 1 created");
    }

    let course2 = await prisma.course.findFirst({
      where: { title: "Advanced UI/UX Design with Figma" },
    });

    if (!course2) {
      course2 = await prisma.course.create({
        data: {
          title: "Advanced UI/UX Design with Figma",
          description: "Learn professional design workflows, component libraries, design systems, prototyping, and handoff.",
          price: 69.99,
          category: "Design",
          thumbnail: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=800",
          published: true,
          level: "advanced",
          language: "English",
          prerequisites: ["Basic Figma knowledge"],
          objectives: ["Create design systems", "Advanced prototyping", "Developer handoff", "Accessibility in design"],
          instructorId: instructor2.id,
        },
      });
      console.log("Course 2 created");
    }

    let course3 = await prisma.course.findFirst({
      where: { title: "Free JavaScript Fundamentals" },
    });

    if (!course3) {
      course3 = await prisma.course.create({
        data: {
          title: "Free JavaScript Fundamentals",
          description: "Perfect starting point for beginners — variables, functions, DOM, async/await, ES6+.",
          price: 0,
          category: "Programming",
          thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800",
          published: true,
          level: "beginner",
          language: "English",
          prerequisites: ["None"],
          objectives: ["Understand JS basics", "Work with DOM", "Handle async code", "Modern JS features"],
          instructorId: instructor1.id,
        },
      });
      console.log("Course 3 created");
    }

    console.log("Courses ready");

    // ── 3. Lessons for Course 1 (React) ──────────────────────────────────────
    console.log("🎥 Creating lessons for React course...");

    const reactLessons = [
      { title: "React Setup & JSX", duration: 45, order: 1 },
      { title: "Components & Props", duration: 60, order: 2 },
      { title: "State & useState Hook", duration: 55, order: 3 },
      { title: "useEffect & Side Effects", duration: 70, order: 4 },
      { title: "Routing with Next.js App Router", duration: 80, order: 5 },
    ];

    for (const lessonData of reactLessons) {
      const existingLesson = await prisma.lesson.findFirst({
        where: {
          courseId: course1.id,
          title: lessonData.title,
        },
      });

      if (!existingLesson) {
        await prisma.lesson.create({
          data: {
            title: lessonData.title,
            duration: lessonData.duration,
            order: lessonData.order,
            published: true,
            courseId: course1.id,
          },
        });
        console.log(`Lesson created: ${lessonData.title}`);
      }
    }

    console.log("Lessons ready");

    // ── 4. Enrollments ───────────────────────────────────────────────────────
    console.log("📝 Creating enrollments...");

    const enrollment1 = await prisma.enrollment.findFirst({
      where: {
        userId: student1.id,
        courseId: course1.id,
      },
    });

    if (!enrollment1) {
      await prisma.enrollment.create({
        data: {
          userId: student1.id,
          courseId: course1.id,
          progress: 65,
          pricePaid: course1.price,
          completedLessons: [],
        },
      });
      console.log("Enrollment 1 created");
    }

    const enrollment2 = await prisma.enrollment.findFirst({
      where: {
        userId: student2.id,
        courseId: course3.id,
      },
    });

    if (!enrollment2) {
      await prisma.enrollment.create({
        data: {
          userId: student2.id,
          courseId: course3.id,
          progress: 100,
          pricePaid: course3.price,
          completedLessons: [],
        },
      });
      console.log("Enrollment 2 created");
    }

    console.log("Enrollments ready");

    // ── 5. Certificates ──────────────────────────────────────────────────────
    console.log("🎓 Creating certificates...");

    const cert1 = await prisma.certificate.findFirst({
      where: {
        userId: student2.id,
        courseId: course3.id,
      },
    });

    if (!cert1) {
      await prisma.certificate.create({
        data: {
          userId: student2.id,
          courseId: course3.id,
          certificateId: "CERT-" + uuidv4().slice(0, 8).toUpperCase(),
          downloadUrl: "/certificates/cert-free-js.pdf",
          issuedAt: new Date(),
        },
      });
      console.log("Certificate created");
    }

    console.log("Certificates ready");

    // ── 6. Notifications ─────────────────────────────────────────────────────
    console.log("🔔 Creating notifications...");

    const notifications = [
      {
        userId: student1.id,
        type: "enrollment",
        title: "Welcome to React Course!",
        message: "You have successfully enrolled in Complete React & Next.js 2026.",
        read: false,
      },
      {
        userId: student2.id,
        type: "certificate",
        title: "Your Certificate is Ready!",
        message: "Congratulations! Download your JavaScript Fundamentals certificate.",
        read: false,
      },
    ];

    for (const n of notifications) {
      const exists = await prisma.notification.findFirst({
        where: {
          userId: n.userId,
          type: n.type,
        },
      });

      if (!exists) {
        await prisma.notification.create({ data: n });
        console.log(`Notification created: ${n.type}`);
      }
    }

    console.log("Notifications ready");

    // ── 7. Testimonials ──────────────────────────────────────────────────────
    console.log("💬 Creating testimonials...");

    const testimonials = [
      {
        name: "Alex Learner",
        role: "Web Developer",
        content:
          "Best React course I've taken. The projects were practical and the instructor explains everything clearly.",
        rating: 5,
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
      },
      {
        name: "Maria Designer",
        role: "UI/UX Designer",
        content:
          "Sarah's Figma course changed how I work. Design systems and handoff are now effortless.",
        rating: 5,
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
      },
    ];

    for (const t of testimonials) {
      const exists = await prisma.testimonial.findFirst({
        where: { name: t.name },
      });

      if (!exists) {
        await prisma.testimonial.create({
          data: {
            ...t,
            approved: true,
          },
        });
        console.log(`Testimonial created: ${t.name}`);
      }
    }

    console.log("\n🎉 Seeding complete!");
    console.log("Login credentials:");
    console.log("Admin:    admin@learnhub.com / admin123");
    console.log("Instructor: john@learnhub.com / instructor123");
    console.log("Student:   student1@learnhub.com / student123");
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
```

## 📄 providers\UploadThingProvider.tsx
```tsx
// providers/UploadThingProvider.tsx
"use client";

import { NextSSRPlugin } from "@uploadthing/react/next-ssr-plugin";
import { extractRouterConfig } from "uploadthing/server";
import { ourFileRouter } from "@/lib/uploadthing";

export function UploadThingProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NextSSRPlugin routerConfig={extractRouterConfig(ourFileRouter)} />
      {children}
    </>
  );
}
```

## 📄 proxy.ts
```typescript
// proxy.ts
import { withAuth } from "next-auth/middleware";
import { NextRequest, NextResponse } from "next/server";

export default withAuth(
  function proxy(req: NextRequest) {
    const { pathname } = req.nextUrl;
    const token = (req as any).nextauth?.token; // type assertion to access nextauth
    const role = token?.role as string | undefined;

    // Public routes - skip auth & redirects
    if (
      pathname === "/" ||
      pathname.startsWith("/courses") ||
      pathname === "/about" ||
      pathname === "/contact" ||
      pathname.startsWith("/api/auth") ||
      pathname.startsWith("/_next") ||
      pathname.startsWith("/favicon") ||
      pathname.startsWith("/logo") ||
      pathname.includes(".")
    ) {
      return NextResponse.next();
    }

    // Protected routes
    const protectedPrefixes = [
      "/student",
      "/instructor",
      "/admin",
      "/dashboard",
      "/profile",
      "/learn",
    ];

    const isProtected = protectedPrefixes.some((prefix) =>
      pathname.startsWith(prefix)
    );

    if (isProtected) {
      if (!token) {
        const loginUrl = new URL("/login", req.url);
        loginUrl.searchParams.set("callbackUrl", pathname);
        return NextResponse.redirect(loginUrl);
      }

      // Role checks – merged nested ifs (Sourcery suggestion)
      if (pathname.startsWith("/admin") && role !== "ADMIN" && !pathname.startsWith("/student")) {
        return NextResponse.redirect(new URL("/student", req.url));
      }

      if (pathname.startsWith("/instructor") && role !== "INSTRUCTOR" && role !== "ADMIN" && !pathname.startsWith("/student")) {
        return NextResponse.redirect(new URL("/student", req.url));
      }

      if ((pathname.startsWith("/instructor") || pathname.startsWith("/admin")) && role === "STUDENT" && !pathname.startsWith("/student")) {
        return NextResponse.redirect(new URL("/student", req.url));
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: [
    "/student/:path*",
    "/instructor/:path*",
    "/admin/:path*",
    "/dashboard/:path*",
    "/profile/:path*",
    "/learn/:path*",
  ],
};
```

## 📄 public\manifest.json
```json
{
  "name": "Your LMS",
  "short_name": "LMS",
  "description": "Learn anytime, anywhere",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#3b82f6",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

## 📄 public\sw.js
```javascript
// public/sw.js
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});
```

## 📄 README.md
```markdown
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
```

## 📄 scripts\fix-categories.ts
```typescript
// scripts/fix-categories.ts
import { prisma } from "@/lib/prisma";

async function fixEmptyCategories() {
  try {
    const result = await prisma.course.updateMany({
      where: {
        OR: [{ category: "" }],
      },
      data: {
        category: "Uncategorized",
      },
    });

    console.log(`✅ Successfully updated ${result.count} courses with empty or null category`);
  } catch (error) {
    console.error("❌ Error updating categories:", error);
  } finally {
    await prisma.$disconnect();
  }
}

fixEmptyCategories();
```

## 📄 sentry.client.config.ts
```typescript
// sentry.client.config.ts
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

  // Adjust in production
  tracesSampleRate: process.env.NODE_ENV === "production" ? 0.2 : 1.0, // 20% of transactions in prod
  replaysSessionSampleRate: 0.1,       // 10% of all sessions
  replaysOnErrorSampleRate: 1.0,       // 100% of sessions with errors

  // Optional: Add release for version tracking
  release: process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA || "local",

  environment: process.env.NODE_ENV,
  debug: process.env.NODE_ENV === "development",

  // Optional: ignore common noise
  ignoreErrors: [
    "Non-Error promise rejection",
    "ResizeObserver loop limit exceeded",
  ],
});
```

## 📄 sentry.edge.config.ts
```typescript
// sentry.edge.config.ts
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 1.0,
});
```

## 📄 sentry.server.config.ts
```typescript
// sentry.server.config.ts
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

  tracesSampleRate: process.env.NODE_ENV === "production" ? 0.2 : 1.0,

  // Release for error grouping
  release: process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA || "local",

  environment: process.env.NODE_ENV,
});
```

## 📄 store\store.ts
```typescript
// store/store.ts
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from "redux-persist";
import persistStorage from "@/lib/persistStorage"; // ← new import

import authReducer from "@/features/auth/authSlice";
import courseReducer from "@/features/courses/courseSlice";
import enrollmentReducer from "@/features/enrollments/enrollmentSlice";
import uiReducer from "@/features/ui/uiSlice";

const persistConfig = {
  key: "root",
  storage: persistStorage, // safe for SSR
};

const rootReducer = combineReducers({
  auth: authReducer,
  courses: courseReducer,
  enrollments: enrollmentReducer,
  ui: uiReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

## 📄 tailwind.config.ts
```typescript
// tailwind.config.ts
import type { Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--color-background)",
        foreground: "var(--color-foreground)",
        card: {
          DEFAULT: "var(--color-card)",
          foreground: "var(--color-card-foreground)",
        },
        popover: {
          DEFAULT: "var(--color-popover)",
          foreground: "var(--color-popover-foreground)",
        },
        primary: {
          DEFAULT: "rgb(59 130 246)", // #3b82f6 - your primary color
          foreground: "rgb(255 255 255)",
          // RGB value for opacity usage in gradients
          rgb: "59 130 246",
        },
        secondary: {
          DEFAULT: "var(--color-secondary)",
          foreground: "var(--color-secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--color-muted)",
          foreground: "var(--color-muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          foreground: "var(--color-accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--color-destructive)",
          foreground: "var(--color-destructive-foreground)",
        },
        border: "var(--color-border)",
        input: "var(--color-input)",
        ring: "var(--color-ring)",
      },
      borderRadius: {
        lg: "var(--radius-lg)",
        md: "var(--radius-md)",
        sm: "var(--radius-sm)",
        xl: "var(--radius-xl)",
        "2xl": "var(--radius-2xl)",
        "3xl": "var(--radius-3xl)",
        "4xl": "var(--radius-4xl)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", ...fontFamily.sans],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("@tailwindcss/forms"),
  ],
  // Optional: safelist dynamic classes if you use them a lot
  safelist: [
    // Add any classes that are generated dynamically
    "bg-primary/10",
    "text-primary",
    // etc.
  ],
};

export default config;
```

## 📄 tests\components\Navbar.test.tsx
```tsx
// tests/components/Navbar.test.tsx
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import Navbar from "@/components/common/Navbar";
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "next-themes";

describe("Navbar", () => {
  it("renders logo and navigation links when not logged in", () => {
    render(
      <SessionProvider session={null}>
        <ThemeProvider attribute="class">
          <Navbar />
        </ThemeProvider>
      </SessionProvider>,
    );

    expect(screen.getByText("LearnHub LMS")).toBeInTheDocument();
    expect(screen.getByText("Courses")).toBeInTheDocument();
    expect(screen.getByText("Login")).toBeInTheDocument();
    expect(screen.getByText("Sign Up")).toBeInTheDocument();
  });

 it("renders logout button when logged in", () => {
    const mockSession = {
      user: {
        id: "user-123",           // ← REQUIRED: add this
        name: "Test User",
        email: "test@example.com",
        role: "STUDENT",
        image: null,              // optional but good to include
      },
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // valid future date
    };

    render(
      <SessionProvider session={null}>
        <ThemeProvider attribute="class">
          <Navbar />
        </ThemeProvider>
      </SessionProvider>,
    );

    expect(screen.getByText("Test User")).toBeInTheDocument();
    expect(screen.getByText("Logout")).toBeInTheDocument();
  });
});
```

## 📄 tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "strictNullChecks": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  // Add these lines
  "types": ["@types/node", "@types/react", "@types/react-dom"],
  "typeRoots": ["./node_modules/@types", "./types"],
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts",
    "**/*.mts",
    // Add these lines
    "types/**/*.d.ts",
    "app/**/*.tsx",
    "app/**/*.ts",
    "next.config.mjs",
    "jest.setup.ts"
, "proxy.ts"  ],
  "exclude": ["node_modules"]
}
```

## 📄 types\admin.ts
```typescript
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
```

## 📄 types\course.ts
```typescript
// types/course.ts
export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  price: number;
  category: string;
  level: "beginner" | "intermediate" | "advanced";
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
  field: "createdAt" | "price" | "averageRating" | "enrolledStudents" | "totalDuration";
  order: "asc" | "desc";
}

// Course creation/update types
export interface CourseInput {
  title: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string;
  level: "beginner" | "intermediate" | "advanced";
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
```

## 📄 types\css.d.ts
```typescript
// types/css.d.ts
declare module "*.css" {
  const content: { [className: string]: string };
  export default content;
}

declare module "*.scss" {
  const content: { [className: string]: string };
  export default content;
}

declare module "*.sass" {
  const content: { [className: string]: string };
  export default content;
}

declare module "*.less" {
  const content: { [className: string]: string };
  export default content;
}
```

## 📄 types\index.ts
```typescript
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
```

## 📄 types\next-auth.d.ts
```typescript
// types/next-auth.d.ts
import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: string;
    };
  }

  interface User {
    id: string;
    role: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: string;
  }
}
```

## 📄 types\uploadthing.ts
```typescript
import type { OurFileRouter } from "@/lib/uploadthing";

// Extract endpoint names for type safety
export type Endpoint = keyof OurFileRouter;

// Type for upload response
export interface UploadResponse<T = any> {
  url: string;
  name: string;
  size: number;
  type: string;
  customId: string | null;
  key: string;
  serverData?: T;
}

// Type-safe upload complete handler
export type UploadCompleteHandler = (res: UploadResponse[] | undefined) => void;

// Type-safe upload error handler
export type UploadErrorHandler = (error: Error) => void;
```

## 📄 vercel.json
```json
{
  "rewrites": [
    { "source": "/api/(.*)", "destination": "/api/$1" }
  ],
  "headers": [
    {
      "source": "/api/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "no-cache" }
      ]
    }
  ],
  "cleanUrls": true,
  "trailingSlash": false,
  "installCommand": "npm install --legacy-peer-deps",
  "buildCommand": "prisma generate && prisma migrate deploy && next build",
  "outputDirectory": ".next"
}
```
