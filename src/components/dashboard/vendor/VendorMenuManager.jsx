"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { Eye, EyeOff, ExternalLink, Pizza, Trash2 } from "lucide-react";
import { secureFetch } from "@/lib/api";

export default function VendorMenuManager({ items, onRefresh }) {
  const [busyId, setBusyId] = useState("");

  const handleToggleAvailability = async (item) => {
    setBusyId(item._id);
    try {
      await secureFetch(`/api/menu/${item._id}`, {
        method: "PATCH",
        body: JSON.stringify({ isAvailable: !item.isAvailable }),
      });
      toast.success(
        item.isAvailable ? "Marked as Sold Out" : "Marked as Available"
      );
      onRefresh();
    } catch (err) {
      toast.error(err.message || "Failed to update item.");
    } finally {
      setBusyId("");
    }
  };

  const handleDelete = async (item) => {
    const confirmed = window.confirm(
      `Delete "${item.name}" from your menu permanently?`
    );
    if (!confirmed) return;

    setBusyId(item._id);
    try {
      await secureFetch(`/api/menu/${item._id}`, { method: "DELETE" });
      toast.success("Pizza deleted from menu.");
      onRefresh();
    } catch (err) {
      toast.error(err.message || "Failed to delete pizza.");
    } finally {
      setBusyId("");
    }
  };

  if (items.length === 0) {
    return (
      <div className="card bg-base-200 border border-base-300 p-10 text-center space-y-2">
        <Pizza className="w-10 h-10 text-primary/60 mx-auto" />
        <h3 className="text-lg font-bold">Your Store Menu Is Empty</h3>
        <p className="text-sm text-base-content/70">
          Switch to the &ldquo;Add New Pizza&rdquo; tab to publish your first
          pizza.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto card bg-base-200 border border-base-300">
      <table className="table table-zebra">
        <thead>
          <tr className="bg-base-300/60 text-base-content">
            <th>Pizza</th>
            <th>Category</th>
            <th>Starting Price</th>
            <th>Status</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const isBusy = busyId === item._id;
            return (
              <tr key={item._id}>
                <td>
                  <div className="font-bold">{item.name}</div>
                  <div className="text-xs text-base-content/60">
                    {item.sizes?.length || 1} size option(s) • {item.prepTime}
                  </div>
                </td>
                <td>
                  <span className="badge badge-outline badge-sm">
                    {item.category}
                  </span>
                </td>
                <td className="font-extrabold text-primary">
                  ${Number(item.price || 0).toFixed(2)}
                </td>
                <td>
                  {item.isAvailable ? (
                    <span className="badge badge-accent badge-sm font-semibold">
                      Available
                    </span>
                  ) : (
                    <span className="badge badge-warning badge-sm font-semibold">
                      Sold Out
                    </span>
                  )}
                </td>
                <td>
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/menu/${item._id}`}
                      title="View public page"
                      className="btn btn-ghost btn-xs"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Link>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleToggleAvailability(item)}
                      className="btn btn-outline btn-xs gap-1"
                    >
                      {item.isAvailable ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" /> Pause
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" /> Enable
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleDelete(item)}
                      aria-label="Delete pizza"
                      className="btn btn-error btn-outline btn-xs"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}