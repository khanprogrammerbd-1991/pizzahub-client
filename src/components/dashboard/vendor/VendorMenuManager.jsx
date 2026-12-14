"use client";

import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  Eye,
  EyeOff,
  ExternalLink,
  Loader2,
  Pencil,
  Pizza,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { secureFetch } from "@/lib/api";

const CATEGORIES = [
  "Vegetarian",
  "Meat Lovers",
  "Specialty",
  "Seafood",
  "Vegan",
  "Classic",
];

export default function VendorMenuManager({ items, onRefresh }) {
  const [busyId, setBusyId] = useState("");
  const [editingItem, setEditingItem] = useState(null);
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  // Edit Modal Form State
  const [editForm, setEditForm] = useState({
    name: "",
    category: "Classic",
    price: "",
    prepTime: "20 mins",
    image: "",
    ingredientsText: "",
    description: "",
    sizes: [{ label: 'Medium (12")', price: "" }],
  });

  const openEditModal = (item) => {
    setEditingItem(item);
    setEditForm({
      name: item.name || "",
      category: item.category || "Classic",
      price: String(item.price || ""),
      prepTime: item.prepTime || "20 mins",
      image: item.image || "",
      ingredientsText: Array.isArray(item.ingredients)
        ? item.ingredients.join(", ")
        : "",
      description: item.description || "",
      sizes:
        Array.isArray(item.sizes) && item.sizes.length > 0
          ? item.sizes.map((s) => ({
              label: s.label,
              price: String(s.price),
            }))
          : [{ label: 'Medium (12")', price: String(item.price || "") }],
    });
  };

  const closeEditModal = () => {
    setEditingItem(null);
  };

  const handleEditSizeChange = (index, field, value) => {
    setEditForm((prev) => ({
      ...prev,
      sizes: prev.sizes.map((s, i) =>
        i === index ? { ...s, [field]: value } : s
      ),
    }));
  };

  const addEditSizeRow = () => {
    if (editForm.sizes.length >= 5) return;
    setEditForm((prev) => ({
      ...prev,
      sizes: [...prev.sizes, { label: "", price: "" }],
    }));
  };

  const removeEditSizeRow = (index) => {
    if (editForm.sizes.length <= 1) return;
    setEditForm((prev) => ({
      ...prev,
      sizes: prev.sizes.filter((_, i) => i !== index),
    }));
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingItem) return;

    const basePrice = Number(editForm.price);
    if (!Number.isFinite(basePrice) || basePrice <= 0) {
      toast.error("Please enter a valid starting price.");
      return;
    }

    const formattedIngredients = editForm.ingredientsText
      .split(",")
      .map((ing) => ing.trim())
      .filter(Boolean);

    const formattedSizes = editForm.sizes
      .map((s) => ({
        label: s.label.trim(),
        price: Number(s.price),
      }))
      .filter((s) => s.label && Number.isFinite(s.price) && s.price > 0);

    setIsSavingEdit(true);
    try {
      const res = await secureFetch(`/api/menu/${editingItem._id}`, {
        method: "PATCH",
        body: JSON.stringify({
          name: editForm.name.trim(),
          category: editForm.category,
          price: basePrice,
          prepTime: editForm.prepTime.trim() || "20 mins",
          image: editForm.image.trim(),
          ingredients: formattedIngredients,
          description: editForm.description.trim(),
          sizes: formattedSizes,
        }),
      });

      toast.success(res.message || "Pizza updated!");
      closeEditModal();
      onRefresh();
    } catch (err) {
      toast.error(err.message || "Failed to update pizza.");
    } finally {
      setIsSavingEdit(false);
    }
  };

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
    <>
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
                        onClick={() => openEditModal(item)}
                        className="btn btn-info btn-outline btn-xs gap-1"
                      >
                        <Pencil className="w-3.5 h-3.5" /> Edit
                      </button>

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

      {/* Edit Pizza Modal */}
      {editingItem && (
        <dialog className="modal modal-open">
          <div className="modal-box max-w-2xl bg-base-100 border border-base-300 space-y-4">
            <div className="flex items-center justify-between border-b border-base-300 pb-3">
              <h3 className="text-lg font-extrabold">
                Edit Pizza: {editingItem.name}
              </h3>
              <button
                type="button"
                onClick={closeEditModal}
                aria-label="Close modal"
                className="btn btn-ghost btn-xs btn-circle"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="form-control">
                  <label className="label py-1">
                    <span className="label-text font-semibold">Pizza Name *</span>
                  </label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    value={editForm.name}
                    onChange={(e) =>
                      setEditForm({ ...editForm, name: e.target.value })
                    }
                    className="input input-bordered input-sm bg-base-100 w-full"
                  />
                </div>

                <div className="form-control">
                  <label className="label py-1">
                    <span className="label-text font-semibold">Category *</span>
                  </label>
                  <select
                    value={editForm.category}
                    onChange={(e) =>
                      setEditForm({ ...editForm, category: e.target.value })
                    }
                    className="select select-bordered select-sm bg-base-100 w-full"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-control">
                  <label className="label py-1">
                    <span className="label-text font-semibold">
                      Starting Price ($) *
                    </span>
                  </label>
                  <input
                    type="number"
                    required
                    min="0.50"
                    max="500"
                    step="0.01"
                    value={editForm.price}
                    onChange={(e) =>
                      setEditForm({ ...editForm, price: e.target.value })
                    }
                    className="input input-bordered input-sm bg-base-100 w-full"
                  />
                </div>

                <div className="form-control">
                  <label className="label py-1">
                    <span className="label-text font-semibold">Prep Time</span>
                  </label>
                  <input
                    type="text"
                    maxLength={30}
                    value={editForm.prepTime}
                    onChange={(e) =>
                      setEditForm({ ...editForm, prepTime: e.target.value })
                    }
                    className="input input-bordered input-sm bg-base-100 w-full"
                  />
                </div>
              </div>

              <div className="form-control">
                <label className="label py-1">
                  <span className="label-text font-semibold">
                    Photo URL (https://)
                  </span>
                </label>
                <input
                  type="url"
                  value={editForm.image}
                  onChange={(e) =>
                    setEditForm({ ...editForm, image: e.target.value })
                  }
                  className="input input-bordered input-sm bg-base-100 w-full"
                />
              </div>

              <div className="form-control">
                <label className="label py-1">
                  <span className="label-text font-semibold">
                    Ingredients (Comma-separated)
                  </span>
                </label>
                <input
                  type="text"
                  value={editForm.ingredientsText}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      ingredientsText: e.target.value,
                    })
                  }
                  className="input input-bordered input-sm bg-base-100 w-full"
                />
              </div>

              <div className="form-control">
                <label className="label py-1">
                  <span className="label-text font-semibold">Description *</span>
                </label>
                <textarea
                  rows={2}
                  required
                  minLength={10}
                  maxLength={600}
                  value={editForm.description}
                  onChange={(e) =>
                    setEditForm({ ...editForm, description: e.target.value })
                  }
                  className="textarea textarea-bordered textarea-sm bg-base-100 w-full"
                />
              </div>

              {/* Size Options Editor */}
              <div className="space-y-2 bg-base-200 p-3 rounded-xl border border-base-300">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase">
                    Crust Sizes
                  </span>
                  {editForm.sizes.length < 5 && (
                    <button
                      type="button"
                      onClick={addEditSizeRow}
                      className="btn btn-xs btn-outline btn-primary gap-1"
                    >
                      <Plus className="w-3 h-3" /> Add Size
                    </button>
                  )}
                </div>

                {editForm.sizes.map((size, idx) => (
                  <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                    <input
                      type="text"
                      placeholder='Large (16")'
                      value={size.label}
                      onChange={(e) =>
                        handleEditSizeChange(idx, "label", e.target.value)
                      }
                      className="input input-bordered input-xs col-span-7 bg-base-100"
                    />
                    <input
                      type="number"
                      min="0.50"
                      max="500"
                      step="0.01"
                      placeholder="Price"
                      value={size.price}
                      onChange={(e) =>
                        handleEditSizeChange(idx, "price", e.target.value)
                      }
                      className="input input-bordered input-xs col-span-4 bg-base-100"
                    />
                    <button
                      type="button"
                      disabled={editForm.sizes.length <= 1}
                      onClick={() => removeEditSizeRow(idx)}
                      className="btn btn-ghost btn-xs text-error col-span-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="modal-action pt-2">
                <button
                  type="button"
                  onClick={closeEditModal}
                  className="btn btn-ghost btn-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingEdit}
                  className="btn btn-primary btn-sm font-bold gap-1.5"
                >
                  {isSavingEdit ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
          <div className="modal-backdrop bg-black/50" onClick={closeEditModal} />
        </dialog>
      )}
    </>
  );
}