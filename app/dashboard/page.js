"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { adminProductAPI, adminOrderAPI, adminUserAPI } from "@/utils/api";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    users: 0,
    revenue: 0,
  });

  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [products, orders, users] = await Promise.all([
        adminProductAPI.getAll(),
        adminOrderAPI.getAll(),
        adminUserAPI.getAll(),
      ]);

      const revenue = orders
        .filter((o) => o.status !== "CANCELLED")
        .reduce((sum, o) => sum + o.totalAmount, 0);

      setStats({
        products: products.length,
        orders: orders.length,
        users: users.length,
        revenue: Math.round(revenue),
      });

      setRecentOrders(orders.slice(0, 5));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const statusColor = {
    PENDING:
      "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20",
    CONFIRMED:
      "bg-blue-500/10 text-blue-400 border border-blue-500/20",
    SHIPPED:
      "bg-violet-500/10 text-violet-400 border border-violet-500/20",
    DELIVERED:
      "bg-green-500/10 text-green-400 border border-green-500/20",
    CANCELLED:
      "bg-red-500/10 text-red-400 border border-red-500/20",
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#0b1120] text-white p-12 pl-20 relative overflow-hidden">

        {/* Background Glow */}
        <div className="absolute -top-30 -right-30 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-25 -left-25 w-80 h-80 bg-violet-500/20 rounded-full blur-3xl"></div>

        {/* Header */}
        <div className="relative flex items-center justify-between mb-8">
          <div>
            <p className="text-sm text-pink-400 font-medium tracking-wide mb-1">
              ADMIN DASHBOARD
            </p>

            <h1 className="text-4xl font-black tracking-tight">
              Welcome Back 👋
            </h1>

            <p className="text-gray-400 mt-2 text-sm">
              Here’s what’s happening with your store today.
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8 relative">
          {[
            {
              label: "Total Products",
              value: stats.products,
              icon: "ri-shopping-bag-3-line",
              color:
                "from-pink-500 to-rose-500",
              bg: "bg-pink-500/10",
            },
            {
              label: "Total Orders",
              value: stats.orders,
              icon: "ri-file-list-3-line",
              color:
                "from-blue-500 to-cyan-500",
              bg: "bg-blue-500/10",
            },
            {
              label: "Total Users",
              value: stats.users,
              icon: "ri-group-line",
              color:
                "from-violet-500 to-purple-500",
              bg: "bg-violet-500/10",
            },
            {
              label: "Revenue",
              value: `₹${stats.revenue.toLocaleString()}`,
              icon: "ri-money-rupee-circle-line",
              color:
                "from-emerald-500 to-green-500",
              bg: "bg-green-500/10",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/4] backdrop-blur-xl p-5 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Glow */}
              <div
                className={`absolute top-0 right-0 w-28 h-28 rounded-full blur-3xl opacity-20 bg-linear-to-br ${stat.color}`}
              ></div>

              <div
                className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center mb-5 border border-white/10`}
              >
                <div
                  className={`w-10 h-10 rounded-xl bg-linear-to-br ${stat.color} flex items-center justify-center shadow-lg`}
                >
                  <i className={`${stat.icon} text-white text-xl`}></i>
                </div>
              </div>

              <div className="relative">
                <h2 className="text-3xl font-black tracking-tight">
                  {loading ? "..." : stat.value}
                </h2>

                <p className="text-gray-400 text-sm mt-1">
                  {stat.label}
                </p>
              </div>

              {/* Bottom Accent */}
              <div
                className={`absolute bottom-0 left-0 h-1 w-full bg-linear-to-r ${stat.color}`}
              ></div>
            </div>
          ))}
        </div>

        {/* Analytics + Orders */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          {/* Revenue Card */}
          <div className="xl:col-span-1 rounded-3xl border border-white/10 bg-white/4 backdrop-blur-xl p-6 relative overflow-hidden">

            <div className="absolute -top-12.5 -right-12.5 w-40 h-40 bg-green-500/10 rounded-full blur-3xl"></div>

            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-gray-400 text-sm">
                  Monthly Revenue
                </p>

                <h2 className="text-4xl font-black mt-2">
                  ₹{stats.revenue.toLocaleString()}
                </h2>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center border border-green-500/20">
                <i className="ri-line-chart-line text-green-400 text-2xl"></i>
              </div>
            </div>

            {/* Fake Progress */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">Growth</span>
                <span className="text-green-400 font-semibold">
                  +18.4%
                </span>
              </div>

              <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full w-[78%] rounded-full bg-linear-to-r from-green-400 to-emerald-500"></div>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="xl:col-span-2 rounded-3xl border border-white/10 bg-white/4 backdrop-blur-xl overflow-hidden">

            {/* Header */}
            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">
                  Recent Orders
                </h2>

                <p className="text-gray-400 text-sm mt-1">
                  Latest transactions from customers
                </p>
              </div>

              <a
                href="/orders"
                className="text-sm text-pink-400 hover:text-pink-300 transition-all"
              >
                View All →
              </a>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-white/3">
                  <tr>
                    {["Order", "Items", "Amount", "Status", "Date"].map(
                      (h) => (
                        <th
                          key={h}
                          className="px-6 py-4 text-left text-xs font-semibold tracking-wider text-gray-500 uppercase"
                        >
                          {h}
                        </th>
                      )
                    )}
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/5">
                  {recentOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="hover:bg-white/3 transition-all"
                    >
                      <td className="px-6 py-5">
                        <div>
                          <p className="font-semibold text-white">
                            #ZV{order.id}
                          </p>

                          <p className="text-xs text-gray-500 mt-1">
                            Order ID
                          </p>
                        </div>
                      </td>

                      <td className="px-6 py-5 text-sm text-gray-300">
                        {order.items?.length} items
                      </td>

                      <td className="px-6 py-5">
                        <span className="font-bold text-white">
                          ₹{order.totalAmount}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide ${statusColor[order.status]}`}
                        >
                          {order.status}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-sm text-gray-500">
                        {new Date(order.createdAt).toLocaleDateString(
                          "en-IN"
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Empty */}
            {!loading && recentOrders.length === 0 && (
              <div className="py-20 text-center">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
                  <i className="ri-inbox-line text-3xl text-gray-500"></i>
                </div>

                <h3 className="text-lg font-semibold text-white">
                  No Orders Yet
                </h3>

                <p className="text-gray-500 text-sm mt-2">
                  Orders will appear here once customers start buying.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}