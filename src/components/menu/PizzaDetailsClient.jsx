"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  Minus,
  Pizza,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
} from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { secureFetch } from "@/lib/api";

export default function PizzaDetailsClient({ pizza }) {
  const router = useRouter();
  const { data: session, isPending: sessionLoading } = useSession();

  const sizes =
    Array.isArray(pizza.sizes) && pizza.sizes.length > 0
      ? pizza.sizes
      : [{ label: 'Medium (12")', price: Number(pizza.price || 0) }];

  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [isOrdering, setIsOrdering] = useState(false);

  const selectedSize = sizes[selectedSizeIndex] || sizes[0];
  const unitPrice = Number(selectedSize.price || pizza.price || 0);
  const estimatedTotal = (unitPrice * quantity).toFixed(2);

  const hasSafeImage =
    typeof pizza.image === "string" && pizza.image.startsWith("https://");

  const user = session?.user;
  const isCustomer = user?.role === "customer";

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.error("Please sign in as a customer to place an order.");
      router.push("/sign-in");
      return;
    }

    if (!isCustomer) {
      toast.error("Only customer accounts can place pizza orders.");
      return;
    }

    const cleanAddress = deliveryAddress.trim();
    if (cleanAddress.length < 6) {
      toast.error("Please enter a complete delivery address.");
      return;
    }

    setIsOrdering(true);
    try {
      await secureFetch("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          menuItemId: pizza._id,
          sizeLabel: selectedSize.label,
          quantity,
          deliveryAddress: cleanAddress,
          specialInstructions: specialInstructions.trim(),
        }),
      });

      toast.success("Order placed! Track it live in your dashboard.");
      router.push("/dashboard/customer");
      router.refresh();
    } catch (err) {
      toast.error(err.message || "Could not place order.");
      setIsOrdering(false);
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {/* Back Link */}
      <Link
        href="/menu"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-base-content/75 hover:text-primary transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Full Menu</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Pizza Visual & Ingredients */}
        <div className="lg:col-span-6 space-y-5">
          <div className="card bg-base-200 border border-base-300 overflow-hidden shadow-md">
            {hasSafeImage ? (
              <figure className="relative h-72 sm:h-96 w-full bg-base-300">
                <Image
                  src={pizza.image}
                  alt={pizza.name || "Pizza"}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </figure>
            ) : (
              <div className="h-72 sm:h-80 bg-gradient-to-br from-primary/15 via-secondary/15 to-base-300 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-24 h-24 rounded-full bg-primary text-primary-content flex items-center justify-center shadow-lg mb-3">
                  <Pizza className="w-12 h-12" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-base-content/60">
                  800°F Wood-Fired Artisan Pizza
                </span>
              </div>
            )}
          </div>

          {/* Ingredients & Kitchen Metadata */}
          <div className="card bg-base-200 border border-base-300 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Store className="w-4 h-4 text-primary" />
                Prepared by <strong className="text-primary">{pizza.vendorName}</strong>
              </span>
              <span className="inline-flex items-center gap-1 text-base-content/75">
                <Clock className="w-4 h-4" /> {pizza.prepTime || "20 mins"}
              </span>
            </div>

            {Array.isArray(pizza.ingredients) && pizza.ingredients.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-base-300">
                <h3 className="text-xs font-bold uppercase tracking-wider text-base-content/60">
                  Fresh Ingredients
                </h3>
                <div className="flex flex-wrap gap-2">
                  {pizza.ingredients.map((ing, idx) => (
                    <span
                      key={idx}
                      className="badge badge-outline bg-base-100 text-xs font-medium py-2.5"
                    >
                      <CheckCircle2 className="w-3 h-3 text-accent mr-1" />
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Customization & Order Form */}
        <div className="lg:col-span-6">
          <div className="card bg-base-200 border border-base-300 shadow-lg">
            <div className="card-body p-6 sm:p-8 space-y-5">
              {/* Badges & Title */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="badge badge-secondary font-semibold">
                    {pizza.category}
                  </span>
                  {pizza.isFeatured && (
                    <span className="badge badge-primary font-bold gap-1">
                      <Sparkles className="w-3 h-3" /> Featured Kitchen
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-warning ml-auto">
                    <Star className="w-4 h-4 fill-warning" /> {pizza.rating || "4.9"}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-base-content">
                  {pizza.name}
                </h1>

                <p className="text-sm sm:text-base text-base-content/75 leading-relaxed">
                  {pizza.description}
                </p>
              </div>

              {/* Step 1: Select Size */}
              <div className="space-y-2">
                <span className="text-sm font-bold block">1. Choose Pizza Size</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {sizes.map((size, idx) => {
                    const active = idx === selectedSizeIndex;
                    return (
                      <button
                        key={`${size.label}-${idx}`}
                        type="button"
                        onClick={() => setSelectedSizeIndex(idx)}
                        className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                          active
                            ? "border-primary bg-primary/10 ring-1 ring-primary"
                            : "border-base-300 bg-base-100 hover:border-primary/40"
                        }`}
                      >
                        <span className="font-bold text-sm">{size.label}</span>
                        <span className="font-extrabold text-primary">
                          ${Number(size.price).toFixed(2)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Quantity */}
              <div className="flex items-center justify-between bg-base-100 p-3.5 rounded-xl border border-base-300">
                <span className="text-sm font-bold">2. Quantity</span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(q - 1, 1))}
                    aria-label="Decrease quantity"
                    className="btn btn-circle btn-xs sm:btn-sm btn-outline"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-extrabold text-base w-6 text-center">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(q + 1, 20))}
                    aria-label="Increase quantity"
                    className="btn btn-circle btn-xs sm:btn-sm btn-outline"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Step 3: Delivery Details & Order Action */}
              {sessionLoading ? (
                <div className="skeleton h-28 w-full rounded-xl" />
              ) : !user ? (
                <div className="bg-base-100 border border-base-300 rounded-xl p-5 text-center space-y-3">
                  <p className="text-sm font-semibold">
                    Sign in with a customer account to order this pizza
                  </p>
                  <div className="flex justify-center gap-2">
                    <Link href="/sign-in" className="btn btn-primary btn-sm font-bold">
                      Sign In to Order
                    </Link>
                    <Link href="/sign-up" className="btn btn-outline btn-sm">
                      Create Account
                    </Link>
                  </div>
                </div>
              ) : !isCustomer ? (
                <div className="alert alert-info text-xs sm:text-sm">
                  <span>
                    You are signed in as <strong>{user.role}</strong>. Switch to a
                    customer account to place food orders.
                  </span>
                </div>
              ) : (
                <form onSubmit={handlePlaceOrder} className="space-y-4">
                  <div className="form-control">
                    <label htmlFor="deliveryAddress" className="label py-1">
                      <span className="label-text font-bold">
                        3. Delivery Address *
                      </span>
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/50" />
                      <input
                        id="deliveryAddress"
                        type="text"
                        required
                        placeholder="House 14, Road 7, Dhanmondi..."
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        className="input input-bordered w-full pl-10 bg-base-100"
                      />
                    </div>
                  </div>

                  <div className="form-control">
                    <label htmlFor="specialInstructions" className="label py-1">
                      <span className="label-text font-medium">
                        Kitchen Note <span className="text-xs opacity-60">(Optional)</span>
                      </span>
                    </label>
                    <input
                      id="specialInstructions"
                      type="text"
                      maxLength={200}
                      placeholder="Extra chili flakes, well-done crust..."
                      value={specialInstructions}
                      onChange={(e) => setSpecialInstructions(e.target.value)}
                      className="input input-bordered w-full bg-base-100"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isOrdering}
                    className="btn btn-primary btn-lg w-full font-bold gap-2"
                  >
                    {isOrdering ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Placing Order...
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-5 h-5" />
                        <span>Place Order — ${estimatedTotal}</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}