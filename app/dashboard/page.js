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
    PENDING: "bg-yellow-100 text-yellow-700",
    CONFIRMED: "bg-blue-100 text-blue-700",
    SHIPPED: "bg-purple-100 text-purple-700",
    DELIVERED: "bg-green-100 text-green-700",
    CANCELLED: "bg-red-100 text-red-500",
  };

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-sm text-gray-400 mt-0.5">Welcome back, here's what's happening</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Products", value: stats.products, icon: "ri-shopping-bag-line", color: "bg-pink-50 text-pink-500" },
          { label: "Total Orders", value: stats.orders, icon: "ri-file-list-3-line", color: "bg-blue-50 text-blue-500" },
          { label: "Total Users", value: stats.users, icon: "ri-group-line", color: "bg-purple-50 text-purple-500" },
          { label: "Total Revenue", value: `₹${stats.revenue.toLocaleString()}`, icon: "ri-money-rupee-circle-line", color: "bg-green-50 text-green-500" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-5">
            <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mb-3`}>
              <i className={`${stat.icon} text-xl`}></i>
            </div>
            <p className="text-2xl font-bold text-gray-800">{loading ? "..." : stat.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-800">Recent Orders</h2>
          <a href="/orders" className="text-xs text-pink-500">View all →</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                {["Order ID", "Items", "Amount", "Status", "Date"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-medium text-gray-400">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-all">
                  <td className="px-5 py-3 text-sm font-medium text-gray-700">#ZV{order.id}</td>
                  <td className="px-5 py-3 text-sm text-gray-500">{order.items?.length} items</td>
                  <td className="px-5 py-3 text-sm font-semibold text-gray-700">₹{order.totalAmount}</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${statusColor[order.status]}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-xs text-gray-400">
                    {new Date(order.createdAt).toLocaleDateString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </AdminLayout>
  );
}