"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChefHat,
  LayoutDashboard,
  Pizza,
  ShieldAlert,
  ShoppingBag,
  Store,
} from "lucide-react";

const ROLE_LINKS = {
  customer: [
    { label: "My Orders", href: "/dashboard/customer", icon: ShoppingBag },
    { label: "Browse Menu", href: "/menu", icon: Pizza },
  ],
  vendor: [
    { label: "Store Console", href: "/dashboard/vendor", icon: Store },
    { label: "Public Menu", href: "/menu", icon: Pizza },
  ],
  admin: [
    { label: "Admin Control", href: "/dashboard/admin", icon: ShieldAlert },
    { label: "Public Menu", href: "/menu", icon: Pizza },
  ],
};

export default function DashboardHeader({ user }) {
  const pathname = usePathname();
  const role = user?.role || "customer";
  const links = ROLE_LINKS[role] || ROLE_LINKS.customer;

  return (
    <div className="bg-base-200 border-b border-base-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Left: User Identity & Role Badge */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-primary/15 text-primary flex items-center justify-center shrink-0">
            {role === "vendor" ? (
              <ChefHat className="w-6 h-6" />
            ) : (
              <LayoutDashboard className="w-6 h-6" />
            )}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-lg sm:text-xl font-extrabold text-base-content">
                {role === "vendor" && user?.businessName
                  ? user.businessName
                  : user?.name || "Dashboard"}
              </h1>
              <span className="badge badge-primary badge-sm uppercase font-bold">
                {role}
              </span>
              {role === "vendor" && (
                <span className="badge badge-secondary badge-outline badge-sm uppercase font-bold">
                  {user?.subscriptionPlan || "free"} plan
                </span>
              )}
            </div>
            <p className="text-xs text-base-content/70 mt-0.5">{user?.email}</p>
          </div>
        </div>

        {/* Right: Quick Role Navigation */}
        <nav aria-label="Dashboard Navigation" className="flex flex-wrap gap-2">
          {links.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`btn btn-sm gap-1.5 ${
                  active
                    ? "btn-primary font-bold"
                    : "bg-base-100 border-base-300 hover:border-primary"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}