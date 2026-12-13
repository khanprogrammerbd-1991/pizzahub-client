import HeroSection from "@/components/home/HeroSection";
import FeaturedPizzas from "@/components/home/FeaturedPizzas";
import HowItWorks from "@/components/home/HowItWorks";
import VendorCtaBanner from "@/components/home/VendorCtaBanner";

async function getFeaturedPizzas() {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!apiUrl) return [];

    const res = await fetch(`${apiUrl}/api/menu?limit=3`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) return [];

    const result = await res.json();
    const items = Array.isArray(result.data) ? result.data : [];

    // Security: Whitelist only safe public fields before passing to UI components
    return items.map((item) => ({
      _id: String(item._id),
      name: item.name,
      category: item.category,
      badge: item.isFeatured ? "Featured" : "Popular",
      price: item.price,
      prepTime: item.prepTime,
      rating: item.rating || "4.9",
      description: item.description,
      image: item.image || "",
    }));
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const featuredPizzas = await getFeaturedPizzas();

  return (
    <div className="bg-base-100 text-base-content">
      <HeroSection />
      <FeaturedPizzas pizzas={featuredPizzas} />
      <HowItWorks />
      <VendorCtaBanner />
    </div>
  );
}