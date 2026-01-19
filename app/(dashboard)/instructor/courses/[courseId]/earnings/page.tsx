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