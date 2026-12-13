"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useSession } from "@/lib/auth-client";

export default function DashboardRedirectPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (isPending) return;

    const role = session?.user?.role;
    if (role === "admin") {
      router.replace("/dashboard/admin");
    } else if (role === "vendor") {
      router.replace("/dashboard/vendor");
    } else if (role === "customer") {
      router.replace("/dashboard/customer");
    } else {
      router.replace("/sign-in");
    }
  }, [isPending, session, router]);

  return (
    <div className="py-16 flex flex-col items-center justify-center gap-3">
      <Loader2 className="w-7 h-7 animate-spin text-primary" />
      <p className="text-sm text-base-content/70">
        Routing to your workspace...
      </p>
    </div>
  );
}