// "use client";

// import { useEffect, useState } from "react";
// import AdminLayout from "@/components/AdminLayout";
// import { adminOrderAPI } from "@/utils/api";
// import 'remixicon/fonts/remixicon.css'

// const statusOptions = ["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"];

// const statusColor = {
//   PENDING: "bg-yellow-100 text-yellow-700",
//   CONFIRMED: "bg-blue-100 text-blue-700",
//   SHIPPED: "bg-purple-100 text-purple-700",
//   DELIVERED: "bg-green-100 text-green-700",
//   CANCELLED: "bg-red-100 text-red-500",
// };

// export default function OrdersPage() {
//   const [orders, setOrders] = useState([]);
//   const [filtered, setFiltered] = useState([]);
//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] = useState("ALL");
//   const [loading, setLoading] = useState(true);
//   const [updating, setUpdating] = useState(null);
//   const [expanded, setExpanded] = useState(null);

//   useEffect(() => { fetchOrders(); }, []);

//   useEffect(() => {
//     let result = orders;
//     if (statusFilter !== "ALL") {
//       result = result.filter((o) => o.status === statusFilter);
//     }
//     if (search) {
//       result = result.filter((o) =>
//         `ZV${o.id}`.toLowerCase().includes(search.toLowerCase()) ||
//         o.deliveryAddress?.toLowerCase().includes(search.toLowerCase())
//       );
//     }
//     setFiltered(result);
//   }, [search, statusFilter, orders]);

//   const fetchOrders = async () => {
//     try {
//       const data = await adminOrderAPI.getAll();
//       setOrders(data);
//       setFiltered(data);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleStatusUpdate = async (orderId, status) => {
//     setUpdating(orderId);
//     try {
//       const updated = await adminOrderAPI.updateStatus(orderId, status);
//       setOrders((prev) =>
//         prev.map((o) => o.id === orderId ? { ...o, status: updated.status } : o)
//       );
//     } catch (err) {
//       alert(err.message);
//     } finally {
//       setUpdating(null);
//     }
//   };

//   return (
//     <AdminLayout>
//       <div className="mb-6">
//         <h1 className="text-xl font-bold text-gray-800">Orders</h1>
//         <p className="text-sm text-gray-400 mt-0.5">{orders.length} total orders</p>
//       </div>

//       {/* Filters */}
//       <div className="flex gap-3 mb-4">
//         <div className="bg-white rounded-2xl border border-gray-100 px-4 py-3 flex items-center gap-3 flex-1">
//           <i className="ri-search-line text-gray-400"></i>
//           <input
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="Search by order ID or address..."
//             className="flex-1  placeholder:text-gray-400 text-sm outline-none"
//           />
//         </div>
//         <select
//           value={statusFilter}
//           onChange={(e) => setStatusFilter(e.target.value)}
//           className="bg-white border border-gray-100 rounded-2xl px-4 py-3 text-sm outline-none text-gray-600"
//         >
//           <option value="ALL">All Status</option>
//           {statusOptions.map((s) => (
//             <option key={s} value={s}>{s}</option>
//           ))}
//         </select>
//       </div>

//       {/* Orders */}
//       <div className="space-y-3">
//         {loading ? (
//           [...Array(4)].map((_, i) => (
//             <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5">
//               <div className="h-4 bg-gray-100 rounded animate-pulse w-1/3 mb-2" />
//               <div className="h-3 bg-gray-100 rounded animate-pulse w-1/2" />
//             </div>
//           ))
//         ) : filtered.length === 0 ? (
//           <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
//             <p className="text-gray-400 text-sm">No orders found</p>
//           </div>
//         ) : (
//           filtered.map((order) => (
//             <div key={order.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">

//               {/* Order Header */}
//               <div
//                 className="px-5 py-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-all"
//                 onClick={() => setExpanded(expanded === order.id ? null : order.id)}
//               >
//                 <div className="flex items-center gap-4">
//                   <div>
//                     <p className="text-sm font-semibold text-gray-800">#ZV{order.id}</p>
//                     <p className="text-xs text-gray-400 mt-0.5">
//                       {new Date(order.createdAt).toLocaleDateString("en-IN", {
//                         day: "numeric", month: "short", year: "numeric"
//                       })}
//                     </p>
//                   </div>
//                   <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColor[order.status]}`}>
//                     {order.status}
//                   </span>
//                 </div>
//                 <div className="flex items-center gap-4">
//                   <p className="text-sm font-bold text-gray-700">₹{order.totalAmount}</p>
//                   <i className={`ri-arrow-${expanded === order.id ? "up" : "down"}-s-line text-gray-400`}></i>
//                 </div>
//               </div>

//               {/* Expanded */}
//               {expanded === order.id && (
//                 <div className="border-t border-gray-100 px-5 py-4">

//                   {/* Items */}
//                   <div className="space-y-3 mb-4">
//                     {order.items?.map((item) => (
//                       <div key={item.id} className="flex items-center gap-3">
//                         <img
//                           src={item.productImage}
//                           alt={item.productName}
//                           className="w-12 h-12 object-cover rounded-xl"
//                         />
//                         <div className="flex-1">
//                           <p className="text-sm font-medium text-gray-700 line-clamp-1">{item.productName}</p>
//                           <p className="text-xs text-gray-400">Size: {item.size || "Free"} • Qty: {item.quantity}</p>
//                         </div>
//                         <p className="text-sm font-semibold">₹{item.price}</p>
//                       </div>
//                     ))}
//                   </div>

//                   {/* Address + Payment */}
//                   <div className="grid grid-cols-2 gap-3 mb-4">
//                     <div className="bg-gray-50 rounded-xl px-3 py-3">
//                       <p className="text-xs text-gray-400 mb-1">Delivery Address</p>
//                       <p className="text-xs text-gray-700 leading-relaxed">{order.deliveryAddress}</p>
//                     </div>
//                     <div className="bg-gray-50 rounded-xl px-3 py-3">
//                       <p className="text-xs text-gray-400 mb-1">Payment Method</p>
//                       <p className="text-xs font-medium text-gray-700">{order.paymentMethod}</p>
//                       <p className="text-xs text-gray-400 mt-1">Total: ₹{order.totalAmount}</p>
//                     </div>
//                   </div>

//                   {/* Status Update */}
//                   <div className="flex items-center gap-2">
//                     <p className="text-xs text-gray-400 mr-1">Update Status:</p>
//                     {statusOptions.map((status) => (
//                       <button
//                         key={status}
//                         disabled={order.status === status || updating === order.id}
//                         onClick={() => handleStatusUpdate(order.id, status)}
//                         className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
//                           order.status === status
//                             ? "bg-gray-100 text-gray-400 border-gray-100 cursor-default"
//                             : "border-gray-200 text-gray-600 hover:border-pink-300 hover:text-pink-500"
//                         }`}
//                       >
//                         {updating === order.id ? "..." : status}
//                       </button>
//                     ))}
//                   </div>

//                 </div>
//               )}
//             </div>
//           ))
//         )}
//       </div>
//     </AdminLayout>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { adminOrderAPI } from "@/utils/api";
import "remixicon/fonts/remixicon.css";

const statusOptions = [
  "PENDING",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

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

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  useEffect(() => {
    let result = orders;

    if (statusFilter !== "ALL") {
      result = result.filter((o) => o.status === statusFilter);
    }

    if (search) {
      result = result.filter(
        (o) =>
          `ZV${o.id}`.toLowerCase().includes(search.toLowerCase()) ||
          o.deliveryAddress
            ?.toLowerCase()
            .includes(search.toLowerCase())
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
      const updated = await adminOrderAPI.updateStatus(
        orderId,
        status
      );

      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? { ...o, status: updated.status }
            : o
        )
      );
    } catch (err) {
      alert(err.message);
    } finally {
      setUpdating(null);
    }
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#0b1120] text-white rounded-[32px] p-6 relative overflow-hidden">

        {/* Background Glow */}
        <div className="absolute top-[-120px] right-[-100px] w-80 h-80 bg-pink-500/20 rounded-full blur-3xl"></div>

        <div className="absolute bottom-[-100px] left-[-100px] w-80 h-80 bg-violet-500/20 rounded-full blur-3xl"></div>

        {/* Header */}
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">

          <div>
            <p className="text-pink-400 text-xs tracking-[0.3em] uppercase font-semibold mb-2">
              Orders Management
            </p>

            <h1 className="text-4xl font-black">
              Customer Orders
            </h1>

            <p className="text-gray-400 text-sm mt-2">
              {orders.length} total orders available
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">

            {/* Search */}
            <div className="flex items-center gap-3 bg-white/[0.05] border border-white/10 rounded-2xl px-4 py-3 min-w-[280px] backdrop-blur-xl">
              <i className="ri-search-line text-gray-500"></i>

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search order or address..."
                className="bg-transparent outline-none text-sm text-white placeholder:text-gray-500 w-full"
              />
            </div>

            {/* Select */}
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value)
              }
              className="bg-white/[0.05] border border-white/10 rounded-2xl px-4 py-3 text-sm text-gray-300 outline-none backdrop-blur-xl"
            >
              <option value="ALL">All Status</option>

              {statusOptions.map((s) => (
                <option
                  key={s}
                  value={s}
                  className="bg-[#111827]"
                >
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Orders */}
        <div className="space-y-5 relative">

          {loading ? (
            [...Array(4)].map((_, i) => (
              <div
                key={i}
                className="rounded-3xl bg-white/[0.04] border border-white/10 p-6 animate-pulse"
              >
                <div className="h-5 bg-white/10 rounded w-1/4 mb-3"></div>
                <div className="h-4 bg-white/5 rounded w-1/2"></div>
              </div>
            ))
          ) : filtered.length === 0 ? (
            <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-16 text-center backdrop-blur-xl">

              <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center mx-auto mb-5">
                <i className="ri-inbox-line text-4xl text-gray-500"></i>
              </div>

              <h2 className="text-2xl font-bold">
                No Orders Found
              </h2>

              <p className="text-gray-500 text-sm mt-3">
                Orders will appear here once customers place purchases.
              </p>
            </div>
          ) : (
            filtered.map((order) => (
              <div
                key={order.id}
                className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl overflow-hidden transition-all hover:border-pink-500/20"
              >

                {/* Top */}
                <div
                  onClick={() =>
                    setExpanded(
                      expanded === order.id
                        ? null
                        : order.id
                    )
                  }
                  className="cursor-pointer px-6 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4 hover:bg-white/[0.02] transition-all"
                >

                  {/* Left */}
                  <div className="flex items-center gap-4">

                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-violet-500 flex items-center justify-center shadow-lg">
                      <i className="ri-shopping-bag-3-line text-white text-xl"></i>
                    </div>

                    <div>
                      <h2 className="text-lg font-bold">
                        #ZV{order.id}
                      </h2>

                      <p className="text-gray-500 text-sm mt-1">
                        {new Date(
                          order.createdAt
                        ).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>

                    <span
                      className={`text-xs font-semibold px-3 py-1.5 rounded-full ${statusColor[order.status]}`}
                    >
                      {order.status}
                    </span>
                  </div>

                  {/* Right */}
                  <div className="flex items-center gap-5">

                    <div className="text-right">
                      <p className="text-gray-500 text-xs">
                        Total Amount
                      </p>

                      <p className="text-2xl font-black">
                        ₹{order.totalAmount}
                      </p>
                    </div>

                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                      <i
                        className={`ri-arrow-${
                          expanded === order.id
                            ? "up"
                            : "down"
                        }-s-line text-xl text-gray-400`}
                      ></i>
                    </div>
                  </div>
                </div>

                {/* Expanded */}
                {expanded === order.id && (
                  <div className="border-t border-white/10 px-6 py-6">

                    {/* Items */}
                    <div className="space-y-4 mb-6">
                      {order.items?.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-4 bg-white/[0.03] border border-white/5 rounded-2xl p-3"
                        >
                          <img
                            src={item.productImage}
                            alt={item.productName}
                            className="w-16 h-16 rounded-2xl object-cover"
                          />

                          <div className="flex-1">
                            <h3 className="font-semibold text-white line-clamp-1">
                              {item.productName}
                            </h3>

                            <p className="text-sm text-gray-500 mt-1">
                              Size: {item.size || "Free"} • Qty:{" "}
                              {item.quantity}
                            </p>
                          </div>

                          <div className="text-right">
                            <p className="text-xs text-gray-500">
                              Price
                            </p>

                            <p className="font-bold text-lg">
                              ₹{item.price}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Info */}
                    <div className="grid md:grid-cols-2 gap-4 mb-6">

                      <div className="rounded-2xl bg-white/[0.03] border border-white/5 p-5">
                        <p className="text-xs uppercase tracking-wide text-gray-500 mb-3">
                          Delivery Address
                        </p>

                        <p className="text-sm text-gray-300 leading-relaxed">
                          {order.deliveryAddress}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-white/[0.03] border border-white/5 p-5">
                        <p className="text-xs uppercase tracking-wide text-gray-500 mb-3">
                          Payment Details
                        </p>

                        <p className="text-sm text-white font-semibold">
                          {order.paymentMethod}
                        </p>

                        <p className="text-gray-500 text-sm mt-2">
                          Total Paid: ₹{order.totalAmount}
                        </p>
                      </div>
                    </div>

                    {/* Status Buttons */}
                    <div className="flex flex-wrap items-center gap-3">

                      <p className="text-sm text-gray-500 mr-2">
                        Update Status:
                      </p>

                      {statusOptions.map((status) => (
                        <button
                          key={status}
                          disabled={
                            order.status === status ||
                            updating === order.id
                          }
                          onClick={() =>
                            handleStatusUpdate(
                              order.id,
                              status
                            )
                          }
                          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border
                          ${
                            order.status === status
                              ? "bg-white/10 border-white/10 text-gray-500 cursor-default"
                              : "border-white/10 bg-white/[0.03] text-gray-300 hover:border-pink-500/30 hover:text-pink-400 hover:bg-pink-500/10"
                          }`}
                        >
                          {updating === order.id
                            ? "Updating..."
                            : status}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  );
}