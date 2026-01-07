// app/dashboard/page.tsx
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";

export default async function DashboardGateway() {
  const session = await getServerSession(authOptions);

  // If not logged in → go to login
  if (!session?.user) {
    redirect("/login");
  }

  // Redirect based on role
  switch (session.user.role) {
    case "ADMIN":
      redirect("/admin");
      break;
    case "INSTRUCTOR":
      redirect("/instructor");
      break;
    case "STUDENT":
      redirect("/dashboard/student"); // We'll create this next
      break;
    default:
      redirect("/");
  }
}