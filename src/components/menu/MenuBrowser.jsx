"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Filter,
  Pizza,
  RotateCcw,
  Search,
} from "lucide-react";
import MenuCard from "./MenuCard";

const CATEGORIES = [
  "All",
  "Vegetarian",
  "Meat Lovers",
  "Specialty",
  "Seafood",
  "Vegan",
  "Classic",
];

export default function MenuBrowser() {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 9,
    totalPages: 0,
  });

  // Filter & Sort Controls
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("featured");
  const [page, setPage] = useState(1);

  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  // 1. Debounce search typing by 350ms so we don't spam Express on every keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // 2. Fetch filtered & paginated menu items from Express whenever filters change
  useEffect(() => {
    const controller = new AbortController();

    async function fetchMenu() {
      setIsLoading(true);
      setErrorMsg("");

      try {
        const params = new URLSearchParams({
          page: String(page),
          limit: "9",
          sort,
        });

        if (debouncedSearch) params.set("search", debouncedSearch);
        if (category && category !== "All") params.set("category", category);
        if (maxPrice && Number(maxPrice) > 0) params.set("maxPrice", maxPrice);

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/menu?${params.toString()}`,
          { signal: controller.signal }
        );

        const result = await res.json();

        if (!res.ok || !result.success) {
          throw new Error(result.message || "Failed to load menu items.");
        }

        setItems(result.data || []);
        setPagination(
          result.pagination || { total: 0, page: 1, limit: 9, totalPages: 0 }
        );
      } catch (err) {
        if (err.name !== "AbortError") {
          setErrorMsg(err.message || "Unable to fetch pizza menu.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchMenu();
    return () => controller.abort();
  }, [debouncedSearch, category, maxPrice, sort, page]);

  const handleResetFilters = () => {
    setSearchInput("");
    setDebouncedSearch("");
    setCategory("All");
    setMaxPrice("");
    setSort("featured");
    setPage(1);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-primary">
          Fresh From Local Ovens
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Explore Artisan Pizza Menu
        </h1>
        <p className="text-sm sm:text-base text-base-content/75 max-w-2xl">
          Search by pizza name, ingredients, or local pizzeria—and customize
          your preferred crust size before ordering.
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="card bg-base-200 border border-base-300 p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Bar */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/50" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search pepperoni, truffle, or pizzeria..."
              aria-label="Search pizzas"
              className="input input-bordered w-full pl-10 bg-base-100"
            />
          </div>

          {/* Max Price Filter */}
          <div className="md:col-span-3">
            <input
              type="number"
              min="1"
              max="500"
              step="1"
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(e.target.value);
                setPage(1);
              }}
              placeholder="Max Price ($)"
              aria-label="Maximum price in dollars"
              className="input input-bordered w-full bg-base-100"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="md:col-span-3">
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
              aria-label="Sort pizzas"
              className="select select-bordered w-full bg-base-100"
            >
              <option value="featured">Sort: Featured First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="newest">Newest Arrivals</option>
            </select>
          </div>

          {/* Reset Button */}
          <div className="md:col-span-1">
            <button
              type="button"
              onClick={handleResetFilters}
              title="Reset all filters"
              className="btn btn-outline border-base-300 bg-base-100 w-full"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-base-content/60 mr-1 shrink-0">
            <Filter className="w-3.5 h-3.5" /> Category:
          </span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setPage(1);
              }}
              className={`btn btn-xs sm:btn-sm rounded-full shrink-0 ${
                category === cat
                  ? "btn-primary font-bold"
                  : "bg-base-100 border-base-300 hover:border-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      {!isLoading && !errorMsg && (
        <p className="text-xs sm:text-sm text-base-content/70 font-medium">
          Showing <span className="font-bold text-base-content">{items.length}</span> of{" "}
          <span className="font-bold text-base-content">{pagination.total}</span>{" "}
          available pizzas
        </p>
      )}

      {/* Main Content Grid (Loading Skeletons / Error / Empty / Pizza Cards) */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="card bg-base-200 border border-base-300 p-5 space-y-4"
            >
              <div className="skeleton h-40 w-full rounded-xl" />
              <div className="skeleton h-5 w-2/3" />
              <div className="skeleton h-4 w-full" />
              <div className="skeleton h-9 w-full rounded-lg" />
            </div>
          ))}
        </div>
      ) : errorMsg ? (
        <div className="alert alert-error">
          <span>{errorMsg}</span>
        </div>
      ) : items.length === 0 ? (
        <div className="card bg-base-200 border border-base-300 p-12 text-center space-y-3">
          <Pizza className="w-12 h-12 text-primary/60 mx-auto" />
          <h2 className="text-xl font-bold">No Pizzas Match Your Filters</h2>
          <p className="text-sm text-base-content/70 max-w-md mx-auto">
            Try clearing your search keyword, raising the max price, or
            switching back to &ldquo;All&rdquo; categories.
          </p>
          <div>
            <button
              type="button"
              onClick={handleResetFilters}
              className="btn btn-primary btn-sm font-bold"
            >
              Clear Filters
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <MenuCard key={item._id} item={item} />
          ))}
        </div>
      )}

      {/* Pagination Bar */}
      {!isLoading && pagination.totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-4">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            className="btn btn-outline btn-sm gap-1"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          <span className="text-sm font-semibold px-3">
            Page {pagination.page} of {pagination.totalPages}
          </span>

          <button
            type="button"
            disabled={page >= pagination.totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="btn btn-outline btn-sm gap-1"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
}