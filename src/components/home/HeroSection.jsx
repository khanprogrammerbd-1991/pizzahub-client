import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Flame,
  Pizza,
  ShieldCheck,
  Star,
  Store,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-base-300 bg-gradient-to-b from-base-200/80 to-base-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-bold">
              <Flame className="w-4 h-4" />
              <span>Wood-Fired Artisan Pizzas • Delivered Hot</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
              Craving Real{" "}
              <span className="text-primary">Wood-Fired Pizza</span>{" "}
              Straight From Local Ovens?
            </h1>

            <p className="text-base sm:text-lg text-base-content/75 max-w-2xl leading-relaxed">
              Discover top-rated neighborhood pizzerias on PizzaHub. Customize
              crusts, pick fresh toppings, and enjoy fast, reliable delivery
              baked fresh to order.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/menu"
                className="btn btn-primary btn-lg font-bold gap-2 shadow-md"
              >
                <span>Explore Pizza Menu</span>
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                href="/sign-up"
                className="btn btn-outline btn-lg font-semibold border-base-300 bg-base-100 hover:bg-base-200 hover:text-base-content gap-2"
              >
                <Store className="w-5 h-5 text-secondary" />
                <span>Open Your Pizza Shop</span>
              </Link>
            </div>

            {/* Trust Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-base-300 max-w-lg">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-primary">
                  25+
                </p>
                <p className="text-xs sm:text-sm text-base-content/70">
                  Local Pizzerias
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-secondary">
                  30 min
                </p>
                <p className="text-xs sm:text-sm text-base-content/70">
                  Avg. Delivery
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-accent">
                  4.9 ★
                </p>
                <p className="text-xs sm:text-sm text-base-content/70">
                  Customer Rating
                </p>
              </div>
            </div>
          </div>

          {/* Right Visual Showcase Card */}
          <div className="lg:col-span-5">
            <div className="card bg-base-200 border border-base-300 shadow-xl">
              <div className="card-body p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="badge badge-primary font-bold">
                    TODAY&apos;S SPECIAL
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-warning">
                    <Star className="w-4 h-4 fill-warning" /> 4.9 (420+ orders)
                  </span>
                </div>

                <div className="rounded-2xl bg-gradient-to-br from-primary/15 via-secondary/15 to-base-300 p-8 flex flex-col items-center justify-center text-center border border-base-300">
                  <div className="w-20 h-20 rounded-full bg-primary text-primary-content flex items-center justify-center shadow-lg mb-4">
                    <Pizza className="w-10 h-10" />
                  </div>
                  <h2 className="text-xl font-extrabold">
                    Truffle Mushroom &amp; Burrata
                  </h2>
                  <p className="text-xs text-base-content/70 mt-1">
                    Hand-stretched sourdough • 800°F Stone Baked
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="flex items-center gap-2 bg-base-100 p-3 rounded-xl border border-base-300">
                    <Clock className="w-4 h-4 text-primary shrink-0" />
                    <span className="font-semibold">Ready in 18 mins</span>
                  </div>
                  <div className="flex items-center gap-2 bg-base-100 p-3 rounded-xl border border-base-300">
                    <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                    <span className="font-semibold">100% Fresh Dough</span>
                  </div>
                </div>

                <Link href="/menu" className="btn btn-primary w-full font-bold">
                  Order Now — From $14.99
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}