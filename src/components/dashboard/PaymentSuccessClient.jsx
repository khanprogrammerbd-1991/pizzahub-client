"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { secureFetch } from "@/lib/api";

export default function PaymentSuccessClient() {
  const [status, setStatus] = useState("verifying"); // "verifying" | "success" | "error"
  const [paymentType, setPaymentType] = useState("order_payment");
  const [message, setMessage] = useState("Confirming your payment with Stripe...");

  useEffect(() => {
    let isMounted = true;

    async function verifySession() {
      const params = new URLSearchParams(window.location.search);
      const sessionId = params.get("session_id");

      if (!sessionId) {
        if (isMounted) {
          setStatus("error");
          setMessage("Missing Stripe Checkout session ID in the URL.");
        }
        return;
      }

      try {
        const res = await secureFetch("/api/payments/verify-session", {
          method: "POST",
          body: JSON.stringify({ sessionId }),
        });

        if (isMounted) {
          setPaymentType(res.paymentType || "order_payment");
          setStatus("success");
          setMessage(
            res.paymentType === "vendor_premium"
              ? "Your store has been upgraded to Vendor Premium! Unlimited menu items and Featured placement are now active."
              : "Your pizza order payment is confirmed! Your kitchen is preparing your order."
          );
        }
      } catch (err) {
        if (isMounted) {
          setStatus("error");
          setMessage(
            err.message || "We could not verify this payment session."
          );
        }
      }
    }

    verifySession();
    return () => {
      isMounted = false;
    };
  }, []);

  const returnHref =
    paymentType === "vendor_premium"
      ? "/dashboard/vendor"
      : "/dashboard/customer";

  return (
    <div className="max-w-lg mx-auto py-10">
      <div className="card bg-base-200 border border-base-300 shadow-xl p-8 text-center space-y-5">
        {status === "verifying" && (
          <>
            <Loader2 className="w-14 h-14 animate-spin text-primary mx-auto" />
            <h1 className="text-2xl font-extrabold">Verifying Payment</h1>
            <p className="text-sm text-base-content/75">{message}</p>
          </>
        )}

        {status === "success" && (
          <>
            <div className="w-16 h-16 rounded-full bg-accent/15 text-accent flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent">
              <ShieldCheck className="w-4 h-4" />
              <span>Stripe Verified Receipt</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              Payment Successful!
            </h1>
            <p className="text-sm sm:text-base text-base-content/75 leading-relaxed">
              {message}
            </p>
            <div className="pt-2">
              <Link
                href={returnHref}
                className="btn btn-primary font-bold gap-2"
              >
                <span>Return to Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </>
        )}

        {status === "error" && (
          <>
            <div className="w-16 h-16 rounded-full bg-error/15 text-error flex items-center justify-center mx-auto">
              <AlertCircle className="w-10 h-10" />
            </div>
            <h1 className="text-2xl font-extrabold">Verification Issue</h1>
            <p className="text-sm text-base-content/75">{message}</p>
            <div className="pt-2">
              <Link href="/dashboard" className="btn btn-outline font-bold">
                Back to Dashboard
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}