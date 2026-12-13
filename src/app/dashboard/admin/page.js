"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import AdminDashboardClient from "@/components/dashboard/admin/AdminDashboardClient";

export default function AdminDashboardPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (!isPending && session?.user && session.user.role !== "admin") {
      router.replace("/dashboard");
    }
  }, [isPending, session, router]);

  if (isPending || session?.user?.role !== "admin") {
    return null;
  }

  return <AdminDashboardClient />;
}