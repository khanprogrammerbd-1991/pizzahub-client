import Link from "next/link";
import {
  ArrowRight,
  Award,
  ChefHat,
  Flame,
  HeartHandshake,
  Pizza,
  ShieldCheck,
  Store,
  Truck,
} from "lucide-react";

const PILLARS = [
  {
    title: "48-Hour Cold-Fermented Dough",
    description:
      "Every partner pizzeria on PizzaHub prepares small-batch dough fermented for up to 48 hours—giving every crust a light, airy char and crisp bite.",
    icon: Flame,
  },
  {
    title: "Verified Neighborhood Kitchens",
    description:
      "We partner directly with independent local pizzerias, giving family-owned kitchens modern ordering tools without hidden marketplace markups.",
    icon: Store,
  },
  {
    title: "Live Kitchen-to-Doorstep Tracking",
    description:
      "From the moment your order hits the prep table to the second it leaves the 800°F stone oven, you see real-time status updates in your dashboard.",
    icon: Truck,
  },
  {
    title: "Quality & Freshness Guarantee",
    description:
      "San Marzano tomatoes, fresh fior di latte, and locally sourced produce—prepared strictly after you place your order, never pre-baked.",
    icon: ShieldCheck,
  },
];

export default function AboutContent() {
  return (
    <div className="bg-base-100 text-base-content">
      {/* 1. Hero Header */}
      <section className="bg-base-200/80 border-b border-base-300 py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-bold">
            <Pizza className="w-4 h-4" />
            <span>Our Story &amp; Craft</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Built for People Who Take{" "}
            <span className="text-primary">Real Pizza</span> Seriously
          </h1>

          <p className="text-base sm:text-lg text-base-content/75 max-w-2xl mx-auto leading-relaxed">
            PizzaHub brings independent wood-fired pizzerias and hungry pizza
            lovers onto one fast, transparent platform—where chefs control
            their craft and customers get piping-hot slices every time.
          </p>
        </div>
      </section>

      {/* 2. Mission & Stats Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary">
              Why PizzaHub Exists
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Empowering Local Pizzerias to Thrive Online
            </h2>
            <p className="text-sm sm:text-base text-base-content/80 leading-relaxed">
              Great neighborhood pizzerias shouldn&apos;t have to sacrifice
              their margins just to reach local customers. We built PizzaHub
              with dedicated Vendor Store Consoles, real-time order boards, and
              custom crust builders so independent kitchens can focus on what
              they do best—baking unforgettable pizza.
            </p>
            <p className="text-sm sm:text-base text-base-content/80 leading-relaxed">
              Whether you&apos;re ordering a classic Margherita for family movie
              night or managing a busy Friday evening rush as a vendor, every
              step is engineered for speed, clarity, and reliability.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="card bg-base-200 border border-base-300 p-6 space-y-1">
              <ChefHat className="w-7 h-7 text-primary mb-2" />
              <p className="text-3xl font-extrabold">25+</p>
              <p className="text-xs sm:text-sm text-base-content/70">
                Artisan Partner Kitchens
              </p>
            </div>

            <div className="card bg-base-200 border border-base-300 p-6 space-y-1">
              <Flame className="w-7 h-7 text-secondary mb-2" />
              <p className="text-3xl font-extrabold">800°F</p>
              <p className="text-xs sm:text-sm text-base-content/70">
                Authentic Stone-Deck Baking
              </p>
            </div>

            <div className="card bg-base-200 border border-base-300 p-6 space-y-1">
              <Award className="w-7 h-7 text-warning mb-2" />
              <p className="text-3xl font-extrabold">4.9 / 5</p>
              <p className="text-xs sm:text-sm text-base-content/70">
                Verified Diner Satisfaction
              </p>
            </div>

            <div className="card bg-base-200 border border-base-300 p-6 space-y-1">
              <HeartHandshake className="w-7 h-7 text-accent mb-2" />
              <p className="text-3xl font-extrabold">100%</p>
              <p className="text-xs sm:text-sm text-base-content/70">
                Made-to-Order Freshness
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Four Core Pillars */}
      <section className="bg-base-200/70 border-y border-base-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Our Standards
            </span>
            <h2 className="text-3xl font-extrabold mt-1">
              What Makes Every PizzaHub Order Better
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="card bg-base-100 border border-base-300 p-6 flex flex-row items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="text-sm text-base-content/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Bottom Action Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 text-center space-y-5">
        <h2 className="text-2xl sm:text-3xl font-extrabold">
          Ready to Taste the Difference?
        </h2>
        <p className="text-sm sm:text-base text-base-content/75 max-w-xl mx-auto">
          Browse today&apos;s fresh wood-fired menu or register your own
          pizzeria to start serving local customers.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link href="/menu" className="btn btn-primary font-bold gap-2">
            <span>Browse Pizza Menu</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/contact" className="btn btn-outline font-semibold">
            Contact Our Team
          </Link>
        </div>
      </section>
    </div>
  );
}