import Link from "next/link";
import Image from "next/image";
import { Clock, Pizza, Sparkles, Star, Store } from "lucide-react";

export default function MenuCard({ item }) {
  const hasSafeImage =
    typeof item?.image === "string" && item.image.startsWith("https://");

  const startingPrice = Number(item?.price || 0).toFixed(2);

  return (
    <article className="card bg-base-200 border border-base-300 hover:border-primary/50 shadow-sm hover:shadow-lg transition-all flex flex-col overflow-hidden">
      {/* Top Visual (Safe HTTPS Image or Fallback) */}
      <div className="relative">
        {hasSafeImage ? (
          <figure className="relative h-48 w-full bg-base-300 overflow-hidden">
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </figure>
        ) : (
          <div className="h-40 bg-gradient-to-br from-primary/15 via-secondary/15 to-base-300 flex items-center justify-center border-b border-base-300">
            <Pizza className="w-12 h-12 text-primary/80" />
          </div>
        )}

        {/* Featured Vendor Badge */}
        {item?.isFeatured && (
          <span className="badge badge-primary font-bold text-xs gap-1 absolute top-3 right-3 shadow">
            <Sparkles className="w-3 h-3" />
            Featured
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="card-body p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          {/* Category + Restaurant Name */}
          <div className="flex items-center justify-between gap-2">
            <span className="badge badge-secondary badge-outline font-semibold text-xs">
              {item.category || "Artisan"}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-base-content/70 truncate max-w-[150px]">
              <Store className="w-3.5 h-3.5 text-primary shrink-0" />
              <span className="truncate">{item.vendorName || "Local Kitchen"}</span>
            </span>
          </div>

          {/* Pizza Title */}
          <h2 className="text-lg font-extrabold text-base-content line-clamp-1">
            {item.name}
          </h2>

          {/* Description */}
          <p className="text-sm text-base-content/75 leading-relaxed line-clamp-2">
            {item.description}
          </p>
        </div>

        {/* Footer: Price, Prep Time, Rating & CTA */}
        <div className="pt-3 border-t border-base-300 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-base-content/60 block">
                Starting at
              </span>
              <span className="text-xl font-extrabold text-primary">
                ${startingPrice}
              </span>
            </div>

            <div className="flex items-center gap-3 text-xs text-base-content/75 font-medium">
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {item.prepTime || "20 mins"}
              </span>
              <span className="inline-flex items-center gap-1 text-warning font-bold">
                <Star className="w-3.5 h-3.5 fill-warning" />
                {item.rating || "4.9"}
              </span>
            </div>
          </div>

          <Link
            href={`/menu/${item._id}`}
            className="btn btn-primary btn-sm w-full font-bold"
          >
            Select Size &amp; Order
          </Link>
        </div>
      </div>
    </article>
  );
}