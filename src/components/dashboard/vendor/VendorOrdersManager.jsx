"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { MapPin, ShoppingBag } from "lucide-react";
import { secureFetch } from "@/lib/api";

const STATUS_BADGE = {
  pending: "badge-warning",
  preparing: "badge-info",
  out_for_delivery: "badge-secondary",
  delivered: "badge-accent",
  cancelled: "badge-error",
};

export default function VendorOrdersManager({ orders, onRefresh }) {
  const [updatingId, setUpdatingId] = useState("");

  const handleStatusChange = async (orderId, nextStatus) => {
    setUpdatingId(orderId);
    try {
      const res = await secureFetch(`/api/orders/${orderId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: nextStatus }),
      });
      toast.success(res.message || "Order status updated.");
      onRefresh();
    } catch (err) {
      toast.error(err.message || "Could not update order status.");
    } finally {
      setUpdatingId("");
    }
  };

  if (orders.length === 0) {
    return (
      <div className="card bg-base-200 border border-base-300 p-10 text-center space-y-2">
        <ShoppingBag className="w-10 h-10 text-primary/60 mx-auto" />
        <h3 className="text-lg font-bold">No Customer Orders Yet</h3>
        <p className="text-sm text-base-content/70">
          When customers order your pizzas, incoming tickets will appear right
          here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => {
        const isFinal =
          order.status === "delivered" || order.status === "cancelled";

        return (
          <article
            key={order._id}
            className="card bg-base-200 border border-base-300 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-extrabold text-base">
                  {order.quantity}× {order.pizzaName}
                </span>
                <span className="badge badge-outline badge-sm">
                  {order.sizeLabel}
                </span>
                <span
                  className={`badge badge-sm uppercase font-bold ${
                    STATUS_BADGE[order.status] || "badge-ghost"
                  }`}
                >
                  {order.status.replaceAll("_", " ")}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-base-content/80">
                Customer: <strong>{order.customerName}</strong> (
                {order.customerEmail})
              </p>

              <p className="text-xs text-base-content/70 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>{order.deliveryAddress}</span>
              </p>

              {order.specialInstructions && (
                <p className="text-xs text-secondary font-medium">
                  Note: &ldquo;{order.specialInstructions}&rdquo;
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4 pt-3 lg:pt-0 border-t lg:border-t-0 border-base-300">
              <div className="text-left lg:text-right">
                <span className="text-xs text-base-content/60 block">Total</span>
                <span className="text-lg font-extrabold text-primary">
                  ${Number(order.totalPrice || 0).toFixed(2)}
                </span>
              </div>

              {isFinal ? (
                <span className="text-xs font-semibold text-base-content/60 italic">
                  Finalized
                </span>
              ) : (
                <select
                  aria-label="Update order status"
                  disabled={updatingId === order._id}
                  value={order.status}
                  onChange={(e) =>
                    handleStatusChange(order._id, e.target.value)
                  }
                  className="select select-bordered select-sm bg-base-100 font-semibold"
                >
                  <option value="pending">Pending</option>
                  <option value="preparing">Preparing in Oven</option>
                  <option value="out_for_delivery">Out for Delivery</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancel Order</option>
                </select>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}