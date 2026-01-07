// prisma/seed.ts
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  try {
    // Clear existing data (in correct order due to foreign key constraints)
    console.log("🧹 Clearing existing data...");

    await prisma.certificate.deleteMany();
    await prisma.review.deleteMany();
    await prisma.resource.deleteMany();
    await prisma.lesson.deleteMany();
    await prisma.enrollment.deleteMany();
    await prisma.course.deleteMany();
    await prisma.verificationToken.deleteMany();
    await prisma.passwordResetToken.deleteMany();
    await prisma.instructorProfile.deleteMany();
    await prisma.user.deleteMany();

    console.log("✅ Database cleared");

    // Create admin user
    console.log("👨‍💼 Creating admin user...");
    const adminPassword = await bcrypt.hash("admin123", 10);
    const admin = await prisma.user.create({
      data: {
        name: "Admin User",
        email: "admin@example.com",
        password: adminPassword,
        role: "ADMIN",
        emailVerified: new Date(),
        isActive: true,
      },
    });

    // Create instructor user
    console.log("👨‍🏫 Creating instructor user...");
    const instructorPassword = await bcrypt.hash("instructor123", 10);
    const instructor = await prisma.user.create({
      data: {
        name: "John Instructor",
        email: "instructor@example.com",
        password: instructorPassword,
        role: "INSTRUCTOR",
        emailVerified: new Date(),
        isActive: true,
        bio: "Experienced web developer with 10+ years of experience",
        instructorProfile: {
          create: {
            bio: "Passionate about teaching web development",
            expertise: ["React", "Node.js", "TypeScript", "MongoDB"],
            socialLinks: {
              twitter: "https://twitter.com/johninstructor",
              github: "https://github.com/johninstructor",
              linkedin: "https://linkedin.com/in/johninstructor",
            },
          },
        },
      },
    });

    // Create student user
    console.log("👩‍🎓 Creating student user...");
    const studentPassword = await bcrypt.hash("student123", 10);
    const student = await prisma.user.create({
      data: {
        name: "Jane Student",
        email: "student@example.com",
        password: studentPassword,
        role: "STUDENT",
        emailVerified: new Date(),
        isActive: true,
      },
    });

    // Create sample courses
    console.log("📚 Creating courses...");
    const reactCourse = await prisma.course.create({
      data: {
        title: "Complete React Development Course",
        description:
          "Learn React from scratch to advanced level. Build real-world applications with hooks, context, and modern React patterns.",
        price: 49.99,
        category: "Web Development",
        thumbnail:
          "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070",
        published: true,
        level: "beginner",
        language: "English",
        instructorId: instructor.id,
        prerequisites: [
          "Basic HTML & CSS knowledge",
          "JavaScript fundamentals",
        ],
        objectives: [
          "Build React applications from scratch",
          "Understand React hooks and state management",
          "Create reusable components",
          "Integrate APIs with React",
        ],
      },
    });

    const nodeCourse = await prisma.course.create({
      data: {
        title: "Node.js Backend Masterclass",
        description:
          "Build scalable backend applications with Node.js, Express, and MongoDB. Learn authentication, REST APIs, and deployment.",
        price: 59.99,
        category: "Backend Development",
        thumbnail:
          "https://images.unsplash.com/photo-1627398242454-45a1465c2479?q=80&w=2074",
        published: true,
        level: "intermediate",
        language: "English",
        instructorId: instructor.id,
        prerequisites: ["JavaScript experience", "Basic server knowledge"],
        objectives: [
          "Build REST APIs with Express",
          "Implement authentication and authorization",
          "Connect to MongoDB database",
          "Deploy Node.js applications",
        ],
      },
    });

    // Create lessons
    console.log("🎥 Creating lessons...");
    const lessons = await prisma.lesson.createMany({
      data: [
        {
          title: "Introduction to React",
          videoUrl: "https://www.youtube.com/watch?v=Ke90Tje7VS0",
          duration: 45,
          order: 1,
          courseId: reactCourse.id,
          description: "Get started with React basics and setup",
        },
        {
          title: "Components and Props",
          videoUrl: "https://www.youtube.com/watch?v=9U3IhLAnSxM",
          duration: 60,
          order: 2,
          courseId: reactCourse.id,
          description: "Learn about React components and props system",
        },
        {
          title: "State and Lifecycle",
          videoUrl: "https://www.youtube.com/watch?v=4ORZ1GmjaMc",
          duration: 75,
          order: 3,
          courseId: reactCourse.id,
          description: "Understanding state management and component lifecycle",
        },
      ],
    });

    // Create enrollment
    console.log("📝 Creating enrollment...");
    const enrollment = await prisma.enrollment.create({
      data: {
        userId: student.id,
        courseId: reactCourse.id,
        progress: 33.33,
        completedLessons: [],
      },
    });

    // Create resources
    console.log("📎 Creating resources...");
    await prisma.resource.createMany({
      data: [
        {
          title: "React Cheat Sheet",
          type: "document",
          url: "https://example.com/react-cheatsheet.pdf",
          courseId: reactCourse.id,
          size: 1024 * 500,
        },
        {
          title: "Project Source Code",
          type: "link",
          url: "https://github.com/example/react-course",
          courseId: reactCourse.id,
        },
      ],
    });

    // Create reviews
    console.log("⭐ Creating reviews...");
    await prisma.review.create({
      data: {
        rating: 5,
        comment: "Excellent course! Very comprehensive and well-structured.",
        userId: student.id,
        courseId: reactCourse.id,
      },
    });

    await prisma.testimonial.createMany({
      data: [
        {
          name: "Sarah Johnson",
          role: "Full Stack Developer",
          content:
            "This platform transformed my career. The React course was hands-on and the AI Tutor helped me debug in real-time!",
          rating: 5,
          approved: true,
        },
        {
          name: "Raj Patel",
          role: "Student",
          content:
            "As a beginner, the free courses gave me confidence. The instructors are amazing and the certificate boosted my resume.",
          rating: 5,
          approved: true,
        },
        {
          name: "Emma Chen",
          role: "UI/UX Designer",
          content:
            "The best learning experience I've had online. Clear videos, practical projects, and instant AI help when stuck.",
          rating: 5,
          approved: true,
        },
      ],
    });

    // Update course ratings
    await prisma.course.update({
      where: { id: reactCourse.id },
      data: {
        averageRating: 5,
        totalRatings: 1,
      },
    });

    console.log("\n✅ Database seeded successfully!");
    console.log("========================================");
    console.log("👨‍💼 Admin user: admin@example.com / admin123");
    console.log("👨‍🏫 Instructor: instructor@example.com / instructor123");
    console.log("👩‍🎓 Student: student@example.com / student123");
    console.log("📚 Courses created: 2");
    console.log("🎥 Lessons created: 3");
    console.log("📝 Enrollments: 1");
    console.log("📎 Resources: 2");
    console.log("⭐ Reviews: 1");
    console.log("💬 Testimonials: 3 approved");
    console.log("========================================\n");
  } catch (error) {
    console.error("❌ Seeding error:", error);
    throw error;
  }
}

main()
  .catch((e) => {
    console.error("❌ Fatal seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
