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
