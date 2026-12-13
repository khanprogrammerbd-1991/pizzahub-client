import Link from "next/link";
import { ChefHat, Sparkles } from "lucide-react";

export default function VendorCtaBanner() {
  return (
    <section
      aria-labelledby="vendor-cta-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16"
    >
      <div className="rounded-3xl bg-neutral text-neutral-content p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-xl">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-secondary text-xs font-bold uppercase tracking-wider">
            <ChefHat className="w-4 h-4" />
            <span>For Pizzeria Owners &amp; Chefs</span>
          </div>
          <h2 id="vendor-cta-heading" className="text-2xl sm:text-3xl font-extrabold">
            Grow Your Pizza Business on PizzaHub
          </h2>
          <p className="text-sm sm:text-base text-neutral-content/80 leading-relaxed">
            Create your vendor storefront in minutes, publish unlimited menu
            items with custom sizes, manage incoming orders in real time, and
            upgrade to Vendor Premium for featured placement.
          </p>
        </div>

        <Link
          href="/sign-up"
          className="btn btn-primary btn-lg font-bold shrink-0 gap-2"
        >
          <Sparkles className="w-5 h-5" />
          <span>Register as Vendor</span>
        </Link>
      </div>
    </section>
  );
}