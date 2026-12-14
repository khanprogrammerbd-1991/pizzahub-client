"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import VendorDashboardClient from "@/components/dashboard/vendor/VendorDashboardClient";

export default function VendorDashboardPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (!isPending && session?.user && session.user.role !== "vendor") {
      router.replace("/dashboard");
    }
  }, [isPending, session, router]);

  if (isPending || session?.user?.role !== "vendor") {
    return null;
  }

  return <VendorDashboardClient user={session.user} />;
}