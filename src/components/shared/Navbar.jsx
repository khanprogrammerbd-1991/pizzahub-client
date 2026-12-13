"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Pizza,
  Sun,
  X,
} from "lucide-react";
import { signOut, useSession } from "@/lib/auth-client";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function getDashboardHref(role) {
  if (role === "admin") return "/dashboard/admin";
  if (role === "vendor") return "/dashboard/vendor";
  return "/dashboard/customer";
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState("pizzahub-light");

  // Sync saved theme from localStorage on initial mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("pizzahub-theme");
    if (savedTheme === "pizzahub-dark" || savedTheme === "pizzahub-light") {
      document.documentElement.setAttribute("data-theme", savedTheme);

      const frameId = requestAnimationFrame(() => {
        setTheme(savedTheme);
      });

      return () => cancelAnimationFrame(frameId);
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme =
      theme === "pizzahub-light" ? "pizzahub-dark" : "pizzahub-light";
    setTheme(nextTheme);
    localStorage.setItem("pizzahub-theme", nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      setMobileOpen(false);
      toast.success("Signed out successfully.");
      router.push("/sign-in");
      router.refresh();
    } catch (error) {
      toast.error("Failed to sign out. Please try again.");
    }
  };

  const user = session?.user;
  const dashboardHref = getDashboardHref(user?.role);

  return (
    <header className="sticky top-0 z-50 bg-base-100/95 backdrop-blur border-b border-base-300">
      <nav
        aria-label="Main Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
      >
        {/* Left: Brand Logo */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2 text-xl sm:text-2xl font-extrabold text-primary tracking-tight"
        >
          <Pizza className="w-7 h-7" />
          <span>PizzaHub</span>
        </Link>

        {/* Center: Desktop Navigation Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-base-content/80 hover:text-primary hover:bg-base-200"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}

          {user && (
            <li>
              <Link
                href={dashboardHref}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  pathname.startsWith("/dashboard")
                    ? "bg-primary/10 text-primary"
                    : "text-base-content/80 hover:text-primary hover:bg-base-200"
                }`}
              >
                Dashboard
              </Link>
            </li>
          )}
        </ul>

        {/* Right: Theme Toggle + Auth Controls + Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Light / Dark Theme Button */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="btn btn-ghost btn-circle btn-sm"
          >
            {theme === "pizzahub-light" ? (
              <Moon className="w-4 h-4" />
            ) : (
              <Sun className="w-4 h-4 text-warning" />
            )}
          </button>

          {/* Desktop Auth Section */}
          <div className="hidden lg:flex items-center gap-3">
            {isPending ? (
              <div className="skeleton h-9 w-28 rounded-lg" />
            ) : user ? (
              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-full bg-base-200 hover:bg-base-300 border border-base-300 cursor-pointer transition-colors"
                >
                  {user.image ? (
                    <Image
                      src={user.image}
                      alt={user.name || "User avatar"}
                      width={32}
                      height={32}
                      referrerPolicy="no-referrer"
                      unoptimized
                      className="w-8 h-8 rounded-full object-cover border border-primary/30"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-content flex items-center justify-center font-bold text-sm">
                      {user.name?.charAt(0)?.toUpperCase() || "U"}
                    </div>
                  )}

                  <div className="text-left leading-tight">
                    <p className="text-xs font-bold text-base-content max-w-[110px] truncate">
                      {user.name}
                    </p>
                    <span className="badge badge-xs badge-primary uppercase font-semibold">
                      {user.role || "customer"}
                    </span>
                  </div>
                </div>

                {/* Dropdown Menu */}
                <ul
                  tabIndex={0}
                  className="dropdown-content menu bg-base-200 rounded-box z-50 mt-2 w-56 p-2 shadow-xl border border-base-300"
                >
                  <li className="menu-title px-3 py-1 text-xs opacity-70 truncate">
                    {user.email}
                  </li>
                  <li>
                    <Link href={dashboardHref} className="font-medium">
                      <LayoutDashboard className="w-4 h-4 text-primary" />
                      My Dashboard
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="text-error font-medium"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  className="btn btn-ghost btn-sm font-semibold"
                >
                  Sign In
                </Link>
                <Link
                  href="/sign-up"
                  className="btn btn-primary btn-sm font-bold"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="btn btn-ghost btn-square btn-sm lg:hidden"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-base-100 border-t border-base-300 px-4 pt-3 pb-5 space-y-3 shadow-lg">
          <ul className="space-y-1">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-3 py-2 rounded-lg text-sm font-semibold ${
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-base-content hover:bg-base-200"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}

            {user && (
              <li>
                <Link
                  href={dashboardHref}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-sm font-semibold ${
                    pathname.startsWith("/dashboard")
                      ? "bg-primary/10 text-primary"
                      : "text-base-content hover:bg-base-200"
                  }`}
                >
                  Dashboard ({user.role || "customer"})
                </Link>
              </li>
            )}
          </ul>

          <div className="border-t border-base-300 pt-3">
            {isPending ? (
              <div className="skeleton h-10 w-full rounded-lg" />
            ) : user ? (
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  {user.image ? (
                    <Image
                      src={user.image}
                      alt={user.name || "User avatar"}
                      width={36}
                      height={36}
                      referrerPolicy="no-referrer"
                      unoptimized
                      className="w-9 h-9 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-primary text-primary-content flex items-center justify-center font-bold">
                      {user.name?.charAt(0)?.toUpperCase() || "U"}
                    </div>
                  )}
                  <div className="truncate">
                    <p className="text-sm font-bold truncate">{user.name}</p>
                    <p className="text-xs text-base-content/70 truncate">
                      {user.email}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="btn btn-error btn-sm btn-outline shrink-0"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/sign-in"
                  onClick={() => setMobileOpen(false)}
                  className="btn btn-outline btn-sm w-full"
                >
                  Sign In
                </Link>
                <Link
                  href="/sign-up"
                  onClick={() => setMobileOpen(false)}
                  className="btn btn-primary btn-sm w-full"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}