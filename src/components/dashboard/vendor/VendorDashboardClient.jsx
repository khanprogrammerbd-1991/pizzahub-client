"use client";

import { useCallback, useEffect, useState } from "react";
import VendorPremiumBanner from "./VendorPremiumBanner";
import {
  ChefHat,
  DollarSign,
  Loader2,
  Pizza,
  PlusCircle,
  ShoppingBag,
} from "lucide-react";
import { secureFetch } from "@/lib/api";
import VendorOrdersManager from "./VendorOrdersManager";
import VendorMenuManager from "./VendorMenuManager";
import AddPizzaForm from "./AddPizzaForm";

export default function VendorDashboardClient({ user }) {
  const [activeTab, setActiveTab] = useState("orders");
  const [menuItems, setMenuItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadVendorData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [menuRes, ordersRes] = await Promise.all([
        secureFetch("/api/menu/vendor/my-items"),
        secureFetch("/api/orders/vendor-orders"),
      ]);
      setMenuItems(menuRes.data || []);
      setOrders(ordersRes.data || []);
    } catch (err) {
      console.error("Vendor dashboard load error:", err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      loadVendorData();
    }, 0);

    return () => clearTimeout(timeoutId);
  }, [loadVendorData]);

  const activeOrdersCount = orders.filter(
    (o) => o.status !== "delivered" && o.status !== "cancelled"
  ).length;

  const grossRevenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + Number(o.totalPrice || 0), 0);

  return (
    <div className="space-y-8">
      <VendorPremiumBanner subscriptionPlan={user?.subscriptionPlan} />
      {/* KPI Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card bg-base-200 border border-base-300 p-5 flex flex-row items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-base-content/60">
              Active Orders
            </p>
            <p className="text-2xl font-extrabold mt-1">{activeOrdersCount}</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-warning/15 text-warning flex items-center justify-center">
            <ShoppingBag className="w-5 h-5" />
          </div>
        </div>

        <div className="card bg-base-200 border border-base-300 p-5 flex flex-row items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-base-content/60">
              Published Pizzas
            </p>
            <p className="text-2xl font-extrabold mt-1">{menuItems.length}</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
            <Pizza className="w-5 h-5" />
          </div>
        </div>

        <div className="card bg-base-200 border border-base-300 p-5 flex flex-row items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-base-content/60">
              Store Sales
            </p>
            <p className="text-2xl font-extrabold text-accent mt-1">
              ${grossRevenue.toFixed(2)}
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-accent/15 text-accent flex items-center justify-center">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Workspace Tabs */}
      <div role="tablist" className="tabs tabs-boxed bg-base-200 p-1.5 w-fit">
        <button
          type="button"
          role="tab"
          onClick={() => setActiveTab("orders")}
          className={`tab font-bold gap-1.5 ${
            activeTab === "orders" ? "tab-active !bg-primary !text-primary-content" : ""
          }`}
        >
          <ChefHat className="w-4 h-4" />
          Incoming Orders ({orders.length})
        </button>

        <button
          type="button"
          role="tab"
          onClick={() => setActiveTab("menu")}
          className={`tab font-bold gap-1.5 ${
            activeTab === "menu" ? "tab-active !bg-primary !text-primary-content" : ""
          }`}
        >
          <Pizza className="w-4 h-4" />
          My Menu ({menuItems.length})
        </button>

        <button
          type="button"
          role="tab"
          onClick={() => setActiveTab("add")}
          className={`tab font-bold gap-1.5 ${
            activeTab === "add" ? "tab-active !bg-primary !text-primary-content" : ""
          }`}
        >
          <PlusCircle className="w-4 h-4" />
          Add New Pizza
        </button>
      </div>

      {/* Tab Content */}
      {isLoading ? (
        <div className="py-12 flex justify-center">
          <Loader2 className="w-7 h-7 animate-spin text-primary" />
        </div>
      ) : activeTab === "orders" ? (
        <VendorOrdersManager orders={orders} onRefresh={loadVendorData} />
      ) : activeTab === "menu" ? (
        <VendorMenuManager items={menuItems} onRefresh={loadVendorData} />
      ) : (
        <AddPizzaForm
          onPizzaCreated={() => {
            loadVendorData();
            setActiveTab("menu");
          }}
        />
      )}
    </div>
  );
}