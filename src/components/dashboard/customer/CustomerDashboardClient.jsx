"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  CheckCircle2,
  Clock,
  CreditCard,
  Loader2,
  MapPin,
  Package,
  Pizza,
  RefreshCw,
  ShoppingBag,
  Store,
  XCircle,
} from "lucide-react";
import { secureFetch } from "@/lib/api";

const STATUS_CONFIG = {
  pending: {
    label: "Pending Confirmation",
    badge: "badge-warning",
    step: 1,
  },
  preparing: {
    label: "Preparing in Oven",
    badge: "badge-info",
    step: 2,
  },
  out_for_delivery: {
    label: "Out for Delivery",
    badge: "badge-secondary",
    step: 3,
  },
  delivered: {
    label: "Delivered",
    badge: "badge-accent",
    step: 4,
  },
  cancelled: {
    label: "Cancelled",
    badge: "badge-error",
    step: 0,
  },
};

export default function CustomerDashboardClient() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState("");
  const [payingOrderId, setPayingOrderId] = useState("");

  const fetchMyOrders = useCallback(async () => {
    try {
      const res = await secureFetch("/api/orders/my-orders");
      setOrders(res.data || []);
    } catch (err) {
      toast.error(err.message || "Failed to load your orders.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const fetchOrdersTimeout = window.setTimeout(() => {
      fetchMyOrders();
    }, 0);

    // Notify user if they returned from Stripe Checkout by clicking Back/Cancel
    const params = new URLSearchParams(window.location.search);
    if (params.get("payment") === "cancelled") {
      toast("Checkout cancelled. You can complete payment anytime.", {
        icon: "ℹ️",
      });
      window.history.replaceState({}, "", "/dashboard/customer");
    }
  }, [fetchMyOrders]);

  const handlePayNow = async (orderId) => {
    setPayingOrderId(orderId);
    try {
      const res = await secureFetch("/api/payments/create-order-checkout", {
        method: "POST",
        body: JSON.stringify({ orderId }),
      });

      if (res.url && res.url.startsWith("https://")) {
        window.location.assign(res.url);
      } else {
        throw new Error("Invalid checkout URL returned by server.");
      }
    } catch (err) {
      toast.error(err.message || "Unable to start Stripe Checkout.");
      setPayingOrderId("");
    }
  };

  const handleCancelOrder = async (orderId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this pending pizza order?"
    );
    if (!confirmed) return;

    setCancellingId(orderId);
    try {
      const res = await secureFetch(`/api/orders/${orderId}/cancel`, {
        method: "PATCH",
      });
      toast.success(res.message || "Order cancelled.");
      fetchMyOrders();
    } catch (err) {
      toast.error(err.message || "Could not cancel order.");
    } finally {
      setCancellingId("");
    }
  };

  const activeCount = orders.filter(
    (o) => o.status !== "delivered" && o.status !== "cancelled"
  ).length;

  const totalSpent = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + Number(o.totalPrice || 0), 0);

  return (
    <div className="space-y-8">
      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card bg-base-200 border border-base-300 p-5 flex flex-row items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-base-content/60">
              Total Orders
            </p>
            <p className="text-2xl font-extrabold mt-1">{orders.length}</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
            <ShoppingBag className="w-5 h-5" />
          </div>
        </div>

        <div className="card bg-base-200 border border-base-300 p-5 flex flex-row items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-base-content/60">
              In Progress
            </p>
            <p className="text-2xl font-extrabold text-warning mt-1">
              {activeCount}
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-warning/15 text-warning flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="card bg-base-200 border border-base-300 p-5 flex flex-row items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-base-content/60">
              Total Ordered
            </p>
            <p className="text-2xl font-extrabold text-accent mt-1">
              ${totalSpent.toFixed(2)}
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-accent/15 text-accent flex items-center justify-center">
            <Package className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Section Header + Refresh */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold">My Pizza Orders</h2>
          <p className="text-xs sm:text-sm text-base-content/70">
            Pay securely with Stripe or track live oven-to-doorstep status.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchMyOrders}
          disabled={isLoading}
          className="btn btn-outline btn-sm gap-1.5"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Orders List */}
      {isLoading ? (
        <div className="py-12 flex justify-center">
          <Loader2 className="w-7 h-7 animate-spin text-primary" />
        </div>
      ) : orders.length === 0 ? (
        <div className="card bg-base-200 border border-base-300 p-12 text-center space-y-3">
          <Pizza className="w-12 h-12 text-primary/60 mx-auto" />
          <h3 className="text-xl font-bold">No Orders Yet</h3>
          <p className="text-sm text-base-content/70 max-w-md mx-auto">
            Hungry? Browse hot wood-fired pizzas from local kitchens and place
            your first order.
          </p>
          <div>
            <Link href="/menu" className="btn btn-primary btn-sm font-bold">
              Explore Pizza Menu
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const statusInfo =
              STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
            const isPaid = order.paymentStatus === "paid";
            const canPay = !isPaid && order.status !== "cancelled";

            return (
              <article
                key={order._id}
                className="card bg-base-200 border border-base-300 p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-extrabold">
                        {order.quantity}× {order.pizzaName}
                      </h3>
                      <span className="badge badge-outline badge-sm font-medium">
                        {order.sizeLabel}
                      </span>
                      <span
                        className={`badge badge-sm font-bold uppercase ${statusInfo.badge}`}
                      >
                        {statusInfo.label}
                      </span>
                      {isPaid ? (
                        <span className="badge badge-accent badge-sm font-bold uppercase">
                          Paid
                        </span>
                      ) : (
                        order.status !== "cancelled" && (
                          <span className="badge badge-ghost badge-sm font-semibold uppercase">
                            Unpaid
                          </span>
                        )
                      )}
                    </div>

                    <p className="text-xs sm:text-sm text-base-content/75 flex items-center gap-1.5">
                      <Store className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>
                        Kitchen: <strong>{order.vendorName}</strong>
                      </span>
                    </p>

                    <p className="text-xs text-base-content/70 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-secondary shrink-0" />
                      <span>{order.deliveryAddress}</span>
                    </p>
                  </div>

                  {/* Right: Price, Pay Now & Cancel Actions */}
                  <div className="flex flex-wrap items-center justify-between md:justify-end gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-base-300">
                    <div className="text-left md:text-right mr-1">
                      <span className="text-xs text-base-content/60 block">
                        Order Total
                      </span>
                      <span className="text-xl font-extrabold text-primary">
                        ${Number(order.totalPrice || 0).toFixed(2)}
                      </span>
                    </div>

                    {canPay && (
                      <button
                        type="button"
                        disabled={payingOrderId === order._id}
                        onClick={() => handlePayNow(order._id)}
                        className="btn btn-primary btn-sm font-bold gap-1.5"
                      >
                        {payingOrderId === order._id ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Redirecting...
                          </>
                        ) : (
                          <>
                            <CreditCard className="w-4 h-4" />
                            <span>Pay Now</span>
                          </>
                        )}
                      </button>
                    )}

                    {order.status === "pending" && !isPaid && (
                      <button
                        type="button"
                        disabled={cancellingId === order._id}
                        onClick={() => handleCancelOrder(order._id)}
                        className="btn btn-error btn-outline btn-sm gap-1"
                      >
                        <XCircle className="w-4 h-4" />
                        <span>Cancel</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Live Delivery Progress Bar */}
                {order.status !== "cancelled" && (
                  <ul className="steps steps-horizontal w-full text-xs pt-2 border-t border-base-300">
                    <li
                      className={`step ${
                        statusInfo.step >= 1 ? "step-primary font-semibold" : ""
                      }`}
                    >
                      Pending
                    </li>
                    <li
                      className={`step ${
                        statusInfo.step >= 2 ? "step-primary font-semibold" : ""
                      }`}
                    >
                      Preparing
                    </li>
                    <li
                      className={`step ${
                        statusInfo.step >= 3 ? "step-primary font-semibold" : ""
                      }`}
                    >
                      On the Way
                    </li>
                    <li
                      className={`step ${
                        statusInfo.step >= 4 ? "step-accent font-semibold" : ""
                      }`}
                    >
                      <span className="inline-flex items-center gap-1">
                        {statusInfo.step >= 4 && (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        )}
                        Delivered
                      </span>
                    </li>
                  </ul>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}