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
