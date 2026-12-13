import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Pizza, Star } from "lucide-react";

const FALLBACK_PIZZAS = [
  {
    _id: "fallback-1",
    name: "Margherita Classica",
    category: "Vegetarian",
    badge: "Bestseller",
    price: 12.99,
    prepTime: "15 mins",
    rating: "4.9",
    description:
      "San Marzano crushed tomatoes, fresh fior di latte mozzarella, sweet basil leaves, and extra-virgin olive oil on 48-hour fermented dough.",
  },
  {
    _id: "fallback-2",
    name: "Smoky Pepperoni Feast",
    category: "Meat Lovers",
    badge: "Chef's Pick",
    price: 15.49,
    prepTime: "18 mins",
    rating: "4.8",
    description:
      "Double-layered crispy beef pepperoni, aged provolone, mozzarella blend, oregano, and a drizzle of hot chili-infused honey.",
  },
  {
    _id: "fallback-3",
    name: "Wood-Fired BBQ Chicken",
    category: "Specialty",
    badge: "Popular",
    price: 16.25,
    prepTime: "20 mins",
    rating: "4.9",
    description:
      "Char-grilled herb chicken breast, smoky hickory BBQ glaze, caramelized red onions, smoked gouda, and fresh cilantro.",
  },
];

export default function FeaturedPizzas({ pizzas = [] }) {
  const displayPizzas = pizzas.length > 0 ? pizzas.slice(0, 3) : FALLBACK_PIZZAS;

  return (
    <section
      aria-labelledby="featured-pizzas-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Crowd Favorites
          </span>
          <h2 id="featured-pizzas-heading" className="text-3xl font-extrabold mt-1">
            Signature Wood-Fired Pizzas
          </h2>
        </div>

        <Link
          href="/menu"
          className="btn btn-ghost text-primary font-bold gap-1 self-start sm:self-auto"
        >
          <span>View Full Menu</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {displayPizzas.map((pizza) => {
          const isLiveItem = !String(pizza._id).startsWith("fallback-");
          const detailsHref = isLiveItem ? `/menu/${pizza._id}` : "/menu";
          const hasSafeImage =
            typeof pizza.image === "string" && pizza.image.startsWith("https://");

          return (
            <article
              key={pizza._id}
              className="card bg-base-200 border border-base-300 hover:border-primary/50 shadow-sm hover:shadow-lg transition-all flex flex-col overflow-hidden"
            >
              {/* Visual Header (Safe HTTPS Image or Clean Icon Placeholder) */}
              {hasSafeImage ? (
                <figure className="relative h-44 w-full bg-base-300 overflow-hidden">
                  <Image
                    src={pizza.image}
                    alt={pizza.name}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </figure>
              ) : (
                <div className="h-32 bg-gradient-to-r from-primary/10 via-secondary/10 to-base-300 flex items-center justify-center border-b border-base-300">
                  <Pizza className="w-10 h-10 text-primary/80" />
                </div>
              )}

              <div className="card-body p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="badge badge-secondary badge-outline font-semibold text-xs">
                      {pizza.category || "Artisan"}
                    </span>
                    <span className="badge badge-primary font-bold text-xs">
                      {pizza.badge || "Featured"}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-base-content">
                    {pizza.name}
                  </h3>

                  <p className="text-sm text-base-content/75 leading-relaxed line-clamp-3">
                    {pizza.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-base-300 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-xl font-extrabold text-primary">
                      ${Number(pizza.price || 0).toFixed(2)}
                    </span>
                    <div className="flex items-center gap-3 text-xs text-base-content/70 font-medium">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />{" "}
                        {pizza.prepTime || "20 mins"}
                      </span>
                      <span className="inline-flex items-center gap-1 text-warning font-bold">
                        <Star className="w-3.5 h-3.5 fill-warning" />{" "}
                        {pizza.rating || "4.9"}
                      </span>
                    </div>
                  </div>

                  <Link
                    href={detailsHref}
                    className="btn btn-primary btn-sm w-full font-bold"
                  >
                    {isLiveItem ? "View & Order" : "Customize & Order"}
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}