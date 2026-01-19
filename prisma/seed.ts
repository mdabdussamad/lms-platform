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