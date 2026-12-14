"use client";

import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  Ban,
  CheckCircle,
  DollarSign,
  Loader2,
  Mail,
  MailOpen,
  Pizza,
  Search,
  ShieldAlert,
  ShoppingBag,
  Trash2,
  Users,
} from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { secureFetch } from "@/lib/api";

export default function AdminDashboardClient() {
  const { data: session } = useSession();
  const currentAdminId = session?.user?.id;

  const [activeTab, setActiveTab] = useState("users");
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalVendors: 0,
    totalPizzas: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [messages, setMessages] = useState([]);

  // User Search & Role Filter
  const [userSearch, setUserSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const [isLoading, setIsLoading] = useState(true);
  const [busyId, setBusyId] = useState("");

  const loadAdminData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [statsRes, usersRes, ordersRes, menuRes, messagesRes] =
        await Promise.all([
          secureFetch("/api/admin/stats"),
          secureFetch("/api/admin/users"),
          secureFetch("/api/orders/admin/all"),
          secureFetch("/api/admin/menu"),
          secureFetch("/api/admin/messages"),
        ]);

      setStats(statsRes.data || {});
      setUsers(usersRes.data || []);
      setOrders(ordersRes.data || []);
      setMenuItems(menuRes.data || []);
      setMessages(messagesRes.data || []);
    } catch (err) {
      toast.error(err.message || "Failed to load admin console.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      loadAdminData();
    }, 0);

    return () => clearTimeout(timeoutId);
  }, [loadAdminData]);

  const handleToggleBlock = async (user) => {
    setBusyId(user._id);
    try {
      const res = await secureFetch(`/api/admin/users/${user._id}/block`, {
        method: "PATCH",
        body: JSON.stringify({ isBlocked: !user.isBlocked }),
      });
      toast.success(res.message);
      loadAdminData();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusyId("");
    }
  };

  const handleRoleChange = async (userId, nextRole) => {
    setBusyId(userId);
    try {
      const res = await secureFetch(`/api/admin/users/${userId}/role`, {
        method: "PATCH",
        body: JSON.stringify({ role: nextRole }),
      });
      toast.success(res.message);
      loadAdminData();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusyId("");
    }
  };

  const handleDeleteMenuItem = async (item) => {
    const confirmed = window.confirm(
      `Admin Moderation: Remove "${item.name}" by ${item.vendorName}?`
    );
    if (!confirmed) return;

    setBusyId(item._id);
    try {
      await secureFetch(`/api/menu/${item._id}`, { method: "DELETE" });
      toast.success("Menu item removed.");
      loadAdminData();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusyId("");
    }
  };

  const handleMarkMessageRead = async (messageId) => {
    setBusyId(messageId);
    try {
      const res = await secureFetch(`/api/admin/messages/${messageId}/read`, {
        method: "PATCH",
      });
      toast.success(res.message);
      loadAdminData();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusyId("");
    }
  };

  const filteredUsers = users.filter((u) => {
    const matchesRole = roleFilter === "all" || u.role === roleFilter;
    const q = userSearch.trim().toLowerCase();
    if (!q) return matchesRole;

    const matchesQuery =
      u.name?.toLowerCase().includes(q) ||
      u.email?.toLowerCase().includes(q) ||
      u.businessName?.toLowerCase().includes(q);

    return matchesRole && matchesQuery;
  });

  const unreadMessagesCount = messages.filter(
    (m) => m.status === "unread"
  ).length;

  return (
    <div className="space-y-8">
      {/* Platform KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card bg-base-200 border border-base-300 p-5 flex flex-row items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-base-content/60">
              Total Users
            </p>
            <p className="text-2xl font-extrabold mt-1">{stats.totalUsers}</p>
            <p className="text-xs text-base-content/60">
              {stats.totalVendors} active vendor(s)
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="card bg-base-200 border border-base-300 p-5 flex flex-row items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-base-content/60">
              Live Menu Items
            </p>
            <p className="text-2xl font-extrabold mt-1">{stats.totalPizzas}</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
            <Pizza className="w-5 h-5" />
          </div>
        </div>

        <div className="card bg-base-200 border border-base-300 p-5 flex flex-row items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-base-content/60">
              Platform Orders
            </p>
            <p className="text-2xl font-extrabold mt-1">{stats.totalOrders}</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-info/15 text-info flex items-center justify-center">
            <ShoppingBag className="w-5 h-5" />
          </div>
        </div>

        <div className="card bg-base-200 border border-base-300 p-5 flex flex-row items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-base-content/60">
              Gross Volume
            </p>
            <p className="text-2xl font-extrabold text-accent mt-1">
              ${Number(stats.totalRevenue || 0).toFixed(2)}
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-accent/15 text-accent flex items-center justify-center">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Admin Tabs */}
      <div
        role="tablist"
        className="tabs tabs-boxed bg-base-200 p-1.5 flex flex-wrap w-fit gap-1"
      >
        <button
          type="button"
          role="tab"
          onClick={() => setActiveTab("users")}
          className={`tab font-bold gap-1.5 ${
            activeTab === "users"
              ? "tab-active !bg-primary !text-primary-content"
              : ""
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          Manage Users ({users.length})
        </button>

        <button
          type="button"
          role="tab"
          onClick={() => setActiveTab("orders")}
          className={`tab font-bold gap-1.5 ${
            activeTab === "orders"
              ? "tab-active !bg-primary !text-primary-content"
              : ""
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          All Orders ({orders.length})
        </button>

        <button
          type="button"
          role="tab"
          onClick={() => setActiveTab("menu")}
          className={`tab font-bold gap-1.5 ${
            activeTab === "menu"
              ? "tab-active !bg-primary !text-primary-content"
              : ""
          }`}
        >
          <Pizza className="w-4 h-4" />
          Moderate Menu ({menuItems.length})
        </button>

        <button
          type="button"
          role="tab"
          onClick={() => setActiveTab("messages")}
          className={`tab font-bold gap-1.5 ${
            activeTab === "messages"
              ? "tab-active !bg-primary !text-primary-content"
              : ""
          }`}
        >
          <Mail className="w-4 h-4" />
          Support Inbox ({messages.length})
          {unreadMessagesCount > 0 && (
            <span className="badge badge-warning badge-xs font-extrabold">
              {unreadMessagesCount}
            </span>
          )}
        </button>
      </div>

      {/* Tab Content */}
      {isLoading ? (
        <div className="py-12 flex justify-center">
          <Loader2 className="w-7 h-7 animate-spin text-primary" />
        </div>
      ) : activeTab === "users" ? (
        <div className="space-y-4">
          {/* Search + Role Filter Toolbar */}
          <div className="flex flex-col sm:flex-row gap-3 max-w-2xl">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/50" />
              <input
                type="text"
                placeholder="Search by name, email, or store..."
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                className="input input-bordered w-full pl-10 bg-base-200"
              />
            </div>

            <select
              aria-label="Filter users by role"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="select select-bordered bg-base-200 sm:w-48 font-semibold"
            >
              <option value="all">All Roles ({users.length})</option>
              <option value="customer">Customers</option>
              <option value="vendor">Vendors</option>
              <option value="admin">Admins</option>
            </select>
          </div>

          <div className="overflow-x-auto card bg-base-200 border border-base-300">
            <table className="table table-zebra">
              <thead>
                <tr className="bg-base-300/60 text-base-content">
                  <th>User</th>
                  <th>Role</th>
                  <th>Plan</th>
                  <th>Account Status</th>
                  <th className="text-right">Security Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u) => {
                  const isSelf = u._id === currentAdminId;
                  return (
                    <tr key={u._id}>
                      <td>
                        <div className="font-bold">
                          {u.name}{" "}
                          {isSelf && (
                            <span className="badge badge-xs badge-info ml-1">
                              You
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-base-content/70">
                          {u.email}
                        </div>
                        {u.businessName && (
                          <div className="text-xs text-primary font-medium">
                            Store: {u.businessName}
                          </div>
                        )}
                      </td>

                      <td>
                        <select
                          aria-label="Change user role"
                          disabled={isSelf || busyId === u._id}
                          value={u.role || "customer"}
                          onChange={(e) =>
                            handleRoleChange(u._id, e.target.value)
                          }
                          className="select select-bordered select-xs bg-base-100 font-semibold"
                        >
                          <option value="customer">customer</option>
                          <option value="vendor">vendor</option>
                          <option value="admin">admin</option>
                        </select>
                      </td>

                      <td>
                        <span className="badge badge-outline badge-sm uppercase">
                          {u.subscriptionPlan || "free"}
                        </span>
                      </td>

                      <td>
                        {u.isBlocked ? (
                          <span className="badge badge-error badge-sm font-bold">
                            Blocked
                          </span>
                        ) : (
                          <span className="badge badge-accent badge-sm font-bold">
                            Active
                          </span>
                        )}
                      </td>

                      <td className="text-right">
                        <button
                          type="button"
                          disabled={isSelf || busyId === u._id}
                          onClick={() => handleToggleBlock(u)}
                          className={`btn btn-xs gap-1 ${
                            u.isBlocked
                              ? "btn-accent btn-outline"
                              : "btn-error btn-outline"
                          }`}
                        >
                          {u.isBlocked ? (
                            <>
                              <CheckCircle className="w-3.5 h-3.5" /> Unblock
                            </>
                          ) : (
                            <>
                              <Ban className="w-3.5 h-3.5" /> Block
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : activeTab === "orders" ? (
        <div className="overflow-x-auto card bg-base-200 border border-base-300">
          <table className="table table-zebra">
            <thead>
              <tr className="bg-base-300/60 text-base-content">
                <th>Order Item</th>
                <th>Customer</th>
                <th>Kitchen</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id}>
                  <td>
                    <div className="font-bold">
                      {o.quantity}× {o.pizzaName}
                    </div>
                    <div className="text-xs opacity-70">{o.sizeLabel}</div>
                  </td>
                  <td className="text-xs sm:text-sm">{o.customerName}</td>
                  <td className="text-xs sm:text-sm font-medium">
                    {o.vendorName}
                  </td>
                  <td className="font-extrabold text-primary">
                    ${Number(o.totalPrice || 0).toFixed(2)}
                  </td>
                  <td>
                    <span
                      className={`badge badge-xs font-bold uppercase ${
                        o.paymentStatus === "paid"
                          ? "badge-accent"
                          : "badge-ghost"
                      }`}
                    >
                      {o.paymentStatus || "unpaid"}
                    </span>
                  </td>
                  <td>
                    <span className="badge badge-outline badge-sm uppercase font-semibold">
                      {o.status.replaceAll("_", " ")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : activeTab === "menu" ? (
        <div className="overflow-x-auto card bg-base-200 border border-base-300">
          <table className="table table-zebra">
            <thead>
              <tr className="bg-base-300/60 text-base-content">
                <th>Pizza</th>
                <th>Vendor</th>
                <th>Category</th>
                <th>Price</th>
                <th className="text-right">Moderation</th>
              </tr>
            </thead>
            <tbody>
              {menuItems.map((item) => (
                <tr key={item._id}>
                  <td className="font-bold">{item.name}</td>
                  <td className="text-xs sm:text-sm">{item.vendorName}</td>
                  <td>
                    <span className="badge badge-outline badge-sm">
                      {item.category}
                    </span>
                  </td>
                  <td className="font-extrabold text-primary">
                    ${Number(item.price || 0).toFixed(2)}
                  </td>
                  <td className="text-right">
                    <button
                      type="button"
                      disabled={busyId === item._id}
                      onClick={() => handleDeleteMenuItem(item)}
                      className="btn btn-error btn-outline btn-xs gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        /* Support Inbox Tab */
        <div className="space-y-4">
          {messages.length === 0 ? (
            <div className="card bg-base-200 border border-base-300 p-10 text-center space-y-2">
              <MailOpen className="w-10 h-10 text-primary/60 mx-auto" />
              <h3 className="text-lg font-bold">Support Inbox Is Empty</h3>
              <p className="text-sm text-base-content/70">
                Messages submitted via the /contact form will appear here.
              </p>
            </div>
          ) : (
            messages.map((msg) => {
              const isUnread = msg.status === "unread";
              return (
                <article
                  key={msg._id}
                  className={`card border p-5 space-y-2.5 ${
                    isUnread
                      ? "bg-base-200 border-primary/40 shadow-sm"
                      : "bg-base-200/60 border-base-300"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-extrabold text-base">
                        {msg.name}
                      </span>
                      <span className="text-xs text-base-content/70">
                        ({msg.email})
                      </span>
                      <span className="badge badge-secondary badge-outline badge-sm">
                        {msg.subject}
                      </span>
                      {isUnread && (
                        <span className="badge badge-warning badge-xs font-bold uppercase">
                          New
                        </span>
                      )}
                    </div>

                    {isUnread && (
                      <button
                        type="button"
                        disabled={busyId === msg._id}
                        onClick={() => handleMarkMessageRead(msg._id)}
                        className="btn btn-outline btn-xs gap-1"
                      >
                        <MailOpen className="w-3.5 h-3.5" />
                        <span>Mark Read</span>
                      </button>
                    )}
                  </div>

                  <p className="text-sm text-base-content/85 leading-relaxed">
                    {msg.message}
                  </p>
                </article>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}