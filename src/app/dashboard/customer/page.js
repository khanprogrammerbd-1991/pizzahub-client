"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import CustomerDashboardClient from "@/components/dashboard/customer/CustomerDashboardClient";

export default function CustomerDashboardPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (!isPending && session?.user && session.user.role !== "customer") {
      router.replace("/dashboard");
    }
  }, [isPending, session, router]);

  if (isPending || session?.user?.role !== "customer") {
    return null;
  }

  return <CustomerDashboardClient />;
}