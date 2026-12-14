import Link from "next/link";
import { Home, Pizza, Search } from "lucide-react";

export const metadata = {
  title: "404 - Page Not Found | PizzaHub",
};

export default function NotFoundPage() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full card bg-base-200 border border-base-300 shadow-lg p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-primary/15 text-primary flex items-center justify-center mx-auto">
          <Pizza className="w-9 h-9" />
        </div>

        <div className="space-y-1">
          <span className="text-xs font-extrabold uppercase tracking-widest text-primary">
            Error 404
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            Slice Not Found
          </h1>
        </div>

        <p className="text-sm text-base-content/75 leading-relaxed">
          Looks like the page you&apos;re looking for was already eaten or the
          URL doesn&apos;t exist.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link href="/" className="btn btn-primary btn-sm font-bold gap-1.5">
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link href="/menu" className="btn btn-outline btn-sm font-semibold gap-1.5">
            <Search className="w-4 h-4" />
            <span>Browse Menu</span>
          </Link>
        </div>
      </div>
    </section>
  );
}