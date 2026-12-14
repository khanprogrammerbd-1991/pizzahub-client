"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { CheckCircle2, Crown, Loader2, Sparkles } from "lucide-react";
import { secureFetch } from "@/lib/api";

export default function VendorPremiumBanner({ subscriptionPlan = "free" }) {
  const [isUpgrading, setIsUpgrading] = useState(false);

  const isPremium = subscriptionPlan === "premium";

  const handleUpgrade = async () => {
    setIsUpgrading(true);
    try {
      const res = await secureFetch("/api/payments/create-vendor-subscription", {
        method: "POST",
      });

      if (res.url && res.url.startsWith("https://")) {
        window.location.assign(res.url);
      } else {
        throw new Error("Invalid Stripe Checkout URL.");
      }
    } catch (err) {
      toast.error(err.message || "Unable to start upgrade checkout.");
      setIsUpgrading(false);
    }
  };

  if (isPremium) {
    return (
      <div className="rounded-2xl bg-accent/10 border border-accent/30 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent text-accent-content flex items-center justify-center shrink-0">
            <Crown className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-extrabold text-base">
                Vendor Premium Active
              </h2>
              <span className="badge badge-accent badge-xs font-bold uppercase">
                Verified Pro
              </span>
            </div>
            <p className="text-xs sm:text-sm text-base-content/75 mt-0.5">
              Unlimited menu items unlocked &amp; all your pizzas appear with
              Featured priority placement.
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-accent shrink-0">
          <CheckCircle2 className="w-4 h-4" /> Active Membership
        </span>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-neutral text-neutral-content p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-md">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 text-secondary text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>Free Plan (Up to 6 Menu Items)</span>
        </div>
        <h2 className="text-lg sm:text-xl font-extrabold">
          Upgrade to Vendor Premium — $19.99 One-Time Pass
        </h2>
        <p className="text-xs sm:text-sm text-neutral-content/80">
          Publish unlimited pizzas and automatically boost every pizza in your
          store to the top of the public menu with a Featured badge.
        </p>
      </div>

      <button
        type="button"
        disabled={isUpgrading}
        onClick={handleUpgrade}
        className="btn btn-primary font-bold shrink-0 gap-2"
      >
        {isUpgrading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Opening Stripe...
          </>
        ) : (
          <>
            <Crown className="w-4 h-4" />
            <span>Upgrade Now ($19.99)</span>
          </>
        )}
      </button>
    </div>
  );
}