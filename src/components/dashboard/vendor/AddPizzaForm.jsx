"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { secureFetch } from "@/lib/api";

const CATEGORIES = [
  "Vegetarian",
  "Meat Lovers",
  "Specialty",
  "Seafood",
  "Vegan",
  "Classic",
];

export default function AddPizzaForm({ onPizzaCreated }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Classic");
  const [price, setPrice] = useState("");
  const [prepTime, setPrepTime] = useState("20 mins");
  const [image, setImage] = useState("");
  const [ingredientsText, setIngredientsText] = useState("");
  const [description, setDescription] = useState("");
  const [sizes, setSizes] = useState([
    { label: 'Medium (12")', price: "" },
    { label: 'Large (16")', price: "" },
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSizeChange = (index, field, value) => {
    setSizes((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  };

  const addSizeRow = () => {
    if (sizes.length >= 5) return;
    setSizes((prev) => [...prev, { label: "", price: "" }]);
  };

  const removeSizeRow = (index) => {
    if (sizes.length <= 1) return;
    setSizes((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const basePrice = Number(price);
    if (!Number.isFinite(basePrice) || basePrice <= 0) {
      toast.error("Please enter a valid starting price.");
      return;
    }

    const formattedIngredients = ingredientsText
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const formattedSizes = sizes
      .map((s) => ({
        label: s.label.trim(),
        price: Number(s.price),
      }))
      .filter((s) => s.label && Number.isFinite(s.price) && s.price > 0);

    setIsSubmitting(true);
    try {
      const result = await secureFetch("/api/menu", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          category,
          price: basePrice,
          prepTime: prepTime.trim() || "20 mins",
          image: image.trim(),
          ingredients: formattedIngredients,
          description: description.trim(),
          sizes: formattedSizes,
        }),
      });

      toast.success(result.message || "Pizza published to menu!");

      // Reset form cleanly
      setName("");
      setPrice("");
      setImage("");
      setIngredientsText("");
      setDescription("");
      setSizes([
        { label: 'Medium (12")', price: "" },
        { label: 'Large (16")', price: "" },
      ]);

      if (onPizzaCreated) onPizzaCreated();
    } catch (err) {
      toast.error(err.message || "Failed to add pizza.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card bg-base-200 border border-base-300 p-6 space-y-5"
    >
      <div>
        <h2 className="text-xl font-extrabold">Add New Pizza to Store Menu</h2>
        <p className="text-xs sm:text-sm text-base-content/70 mt-1">
          Published items appear immediately on the public /menu page.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Pizza Name */}
        <div className="form-control">
          <label className="label py-1">
            <span className="label-text font-semibold">Pizza Name *</span>
          </label>
          <input
            type="text"
            required
            minLength={2}
            maxLength={100}
            placeholder="e.g., Quattro Formaggi Wood-Fired"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input input-bordered bg-base-100 w-full"
          />
        </div>

        {/* Category */}
        <div className="form-control">
          <label className="label py-1">
            <span className="label-text font-semibold">Category *</span>
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="select select-bordered bg-base-100 w-full"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Base Price */}
        <div className="form-control">
          <label className="label py-1">
            <span className="label-text font-semibold">Starting Price ($) *</span>
          </label>
          <input
            type="number"
            required
            min="0.50"
            max="500"
            step="0.01"
            placeholder="13.99"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="input input-bordered bg-base-100 w-full"
          />
        </div>

        {/* Prep Time */}
        <div className="form-control">
          <label className="label py-1">
            <span className="label-text font-semibold">Preparation Time</span>
          </label>
          <input
            type="text"
            maxLength={30}
            placeholder="20 mins"
            value={prepTime}
            onChange={(e) => setPrepTime(e.target.value)}
            className="input input-bordered bg-base-100 w-full"
          />
        </div>
      </div>

      {/* Image URL */}
      <div className="form-control">
        <label className="label py-1">
          <span className="label-text font-semibold">
            Pizza Photo URL <span className="text-xs opacity-60">(Optional, must start with https://)</span>
          </span>
        </label>
        <input
          type="url"
          placeholder="https://images.unsplash.com/photo-1513104890138-7c749659a591"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="input input-bordered bg-base-100 w-full"
        />
      </div>

      {/* Ingredients */}
      <div className="form-control">
        <label className="label py-1">
          <span className="label-text font-semibold">
            Ingredients <span className="text-xs opacity-60">(Comma-separated)</span>
          </span>
        </label>
        <input
          type="text"
          placeholder="Mozzarella, San Marzano Tomato, Fresh Basil, Olive Oil"
          value={ingredientsText}
          onChange={(e) => setIngredientsText(e.target.value)}
          className="input input-bordered bg-base-100 w-full"
        />
      </div>

      {/* Description */}
      <div className="form-control">
        <label className="label py-1">
          <span className="label-text font-semibold">Description *</span>
        </label>
        <textarea
          required
          minLength={10}
          maxLength={600}
          rows={3}
          placeholder="Describe the crust, sauce, cheese blend, and flavor notes..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="textarea textarea-bordered bg-base-100 w-full"
        />
      </div>

      {/* Dynamic Sizes Section */}
      <div className="space-y-2.5 bg-base-100 p-4 rounded-xl border border-base-300">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold">
            Crust Size Options <span className="text-xs font-normal opacity-70">(Optional)</span>
          </span>
          {sizes.length < 5 && (
            <button
              type="button"
              onClick={addSizeRow}
              className="btn btn-xs btn-outline btn-primary gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Size
            </button>
          )}
        </div>

        <div className="space-y-2">
          {sizes.map((size, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-2 items-center">
              <input
                type="text"
                placeholder='e.g., Large (16")'
                value={size.label}
                onChange={(e) => handleSizeChange(idx, "label", e.target.value)}
                className="input input-bordered input-sm col-span-7 bg-base-100"
              />
              <input
                type="number"
                min="0.50"
                max="500"
                step="0.01"
                placeholder="Price ($)"
                value={size.price}
                onChange={(e) => handleSizeChange(idx, "price", e.target.value)}
                className="input input-bordered input-sm col-span-4 bg-base-100"
              />
              <button
                type="button"
                disabled={sizes.length <= 1}
                onClick={() => removeSizeRow(idx)}
                aria-label="Remove size"
                className="btn btn-ghost btn-xs text-error col-span-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn btn-primary font-bold gap-2"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Publishing Pizza...
          </>
        ) : (
          <>
            <Plus className="w-4 h-4" />
            Publish Pizza to Menu
          </>
        )}
      </button>
    </form>
  );
}