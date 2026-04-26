"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { adminOrderAPI } from "@/utils/api";
import 'remixicon/fonts/remixicon.css'

const statusOptions = ["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"];

const statusColor = {
  PENDING: "bg-yellow-100 text-yellow-700",
  CONFIRMED: "bg-blue-100 text-blue-700",
  SHIPPED: "bg-purple-100 text-purple-700",
  DELIVERED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-500",
};

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => { fetchOrders(); }, []);

  useEffect(() => {
    let result = orders;
    if (statusFilter !== "ALL") {
      result = result.filter((o) => o.status === statusFilter);
    }
    if (search) {
      result = result.filter((o) =>
        `ZV${o.id}`.toLowerCase().includes(search.toLowerCase()) ||
        o.deliveryAddress?.toLowerCase().includes(search.toLowerCase())
      );
    }
    setFiltered(result);
  }, [search, statusFilter, orders]);

  const fetchOrders = async () => {
    try {
      const data = await adminOrderAPI.getAll();
      setOrders(data);
      setFiltered(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId, status) => {
    setUpdating(orderId);
    try {
      const updated = await adminOrderAPI.updateStatus(orderId, status);
      setOrders((prev) =>
        prev.map((o) => o.id === orderId ? { ...o, status: updated.status } : o)
      );
    } catch (err) {
      alert(err.message);
    } finally {
      setUpdating(null);
    }
  };

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-800">Orders</h1>
        <p className="text-sm text-gray-400 mt-0.5">{orders.length} total orders</p>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-4">
        <div className="bg-white rounded-2xl border border-gray-100 px-4 py-3 flex items-center gap-3 flex-1">
          <i className="ri-search-line text-gray-400"></i>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order ID or address..."
            className="flex-1  placeholder:text-gray-400 text-sm outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-white border border-gray-100 rounded-2xl px-4 py-3 text-sm outline-none text-gray-600"
        >
          <option value="ALL">All Status</option>
          {statusOptions.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Orders */}
      <div className="space-y-3">
        {loading ? (
          [...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5">
              <div className="h-4 bg-gray-100 rounded animate-pulse w-1/3 mb-2" />
              <div className="h-3 bg-gray-100 rounded animate-pulse w-1/2" />
            </div>
          ))
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
            <p className="text-gray-400 text-sm">No orders found</p>
          </div>
        ) : (
          filtered.map((order) => (
            <div key={order.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">

              {/* Order Header */}
              <div
                className="px-5 py-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-all"
                onClick={() => setExpanded(expanded === order.id ? null : order.id)}
              >
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">#ZV{order.id}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {new Date(order.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric", month: "short", year: "numeric"
                      })}
                    </p>
                  </div>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColor[order.status]}`}>
                    {order.status}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-sm font-bold text-gray-700">₹{order.totalAmount}</p>
                  <i className={`ri-arrow-${expanded === order.id ? "up" : "down"}-s-line text-gray-400`}></i>
                </div>
              </div>

              {/* Expanded */}
              {expanded === order.id && (
                <div className="border-t border-gray-100 px-5 py-4">

                  {/* Items */}
                  <div className="space-y-3 mb-4">
                    {order.items?.map((item) => (
                      <div key={item.id} className="flex items-center gap-3">
                        <img
                          src={item.productImage}
                          alt={item.productName}
                          className="w-12 h-12 object-cover rounded-xl"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-700 line-clamp-1">{item.productName}</p>
                          <p className="text-xs text-gray-400">Size: {item.size || "Free"} • Qty: {item.quantity}</p>
                        </div>
                        <p className="text-sm font-semibold">₹{item.price}</p>
                      </div>
                    ))}
                  </div>

                  {/* Address + Payment */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-gray-50 rounded-xl px-3 py-3">
                      <p className="text-xs text-gray-400 mb-1">Delivery Address</p>
                      <p className="text-xs text-gray-700 leading-relaxed">{order.deliveryAddress}</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl px-3 py-3">
                      <p className="text-xs text-gray-400 mb-1">Payment Method</p>
                      <p className="text-xs font-medium text-gray-700">{order.paymentMethod}</p>
                      <p className="text-xs text-gray-400 mt-1">Total: ₹{order.totalAmount}</p>
                    </div>
                  </div>

                  {/* Status Update */}
                  <div className="flex items-center gap-2">
                    <p className="text-xs text-gray-400 mr-1">Update Status:</p>
                    {statusOptions.map((status) => (
                      <button
                        key={status}
                        disabled={order.status === status || updating === order.id}
                        onClick={() => handleStatusUpdate(order.id, status)}
                        className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                          order.status === status
                            ? "bg-gray-100 text-gray-400 border-gray-100 cursor-default"
                            : "border-gray-200 text-gray-600 hover:border-pink-300 hover:text-pink-500"
                        }`}
                      >
                        {updating === order.id ? "..." : status}
                      </button>
                    ))}
                  </div>

                </div>
              )}
            </div>
          ))
        )}
      </div>
    </AdminLayout>
  );
}