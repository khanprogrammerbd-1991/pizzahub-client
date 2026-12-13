import Link from "next/link";
import { Pizza } from "lucide-react";
import PizzaDetailsClient from "@/components/menu/PizzaDetailsClient";

async function getPizzaById(id) {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!apiUrl) return null;

    const res = await fetch(`${apiUrl}/api/menu/${encodeURIComponent(id)}`, {
      cache: "no-store",
    });

    if (!res.ok) return null;

    const result = await res.json();
    if (!result.success || !result.data) return null;

    const item = result.data;
    return {
      _id: String(item._id),
      vendorId: String(item.vendorId || ""),
      vendorName: item.vendorName || "Local Pizzeria",
      name: item.name,
      description: item.description,
      category: item.category,
      price: Number(item.price || 0),
      sizes: Array.isArray(item.sizes) ? item.sizes : [],
      ingredients: Array.isArray(item.ingredients) ? item.ingredients : [],
      prepTime: item.prepTime || "20 mins",
      image: item.image || "",
      isFeatured: Boolean(item.isFeatured),
      rating: item.rating || "4.9",
    };
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const pizza = await getPizzaById(id);

  if (!pizza) {
    return { title: "Pizza Not Found | PizzaHub" };
  }

  return {
    title: `${pizza.name} by ${pizza.vendorName} | PizzaHub`,
    description: pizza.description,
  };
}

export default async function PizzaDetailsPage({ params }) {
  const { id } = await params;
  const pizza = await getPizzaById(id);

  if (!pizza) {
    return (
      <section className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <Pizza className="w-14 h-14 text-primary/60 mx-auto" />
        <h1 className="text-2xl font-extrabold">Pizza Not Found</h1>
        <p className="text-sm text-base-content/75">
          This menu item may have been removed or the link is invalid.
        </p>
        <Link href="/menu" className="btn btn-primary btn-sm font-bold">
          Browse Available Menu
        </Link>
      </section>
    );
  }

  return <PizzaDetailsClient pizza={pizza} />;
}