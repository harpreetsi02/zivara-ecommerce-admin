"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { adminUserAPI } from "@/utils/api";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    setFiltered(
      users.filter(
        (u) =>
          u.name
            ?.toLowerCase()
            .includes(search.toLowerCase()) ||
          u.email
            ?.toLowerCase()
            .includes(search.toLowerCase())
      )
    );
  }, [search, users]);

  const fetchUsers = async () => {
    try {
      const data = await adminUserAPI.getAll();
      setUsers(data);
      setFiltered(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#0b1120] text-white p-12 pl-20 relative overflow-hidden">

        {/* Glow Effects */}
        <div className="absolute -top-30 -right-25 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl"></div>

        <div className="absolute -bottom-25 -left-25 w-80 h-80 bg-violet-500/20 rounded-full blur-3xl"></div>

        {/* Header */}
        <div className="relative mb-8">

          <p className="text-pink-400 text-xs tracking-[0.3em] uppercase font-semibold mb-2">
            User Management
          </p>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

            <div>
              <h1 className="text-4xl font-black">
                Platform Users
              </h1>

              <p className="text-gray-400 text-sm mt-2">
                {users.length} registered users across your platform
              </p>
            </div>

            {/* Search */}
            <div className="w-full lg:w-90">
              <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 backdrop-blur-xl">
                <i className="ri-search-line text-gray-500"></i>

                <input
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  placeholder="Search users..."
                  className="bg-transparent outline-none text-sm text-white placeholder:text-gray-500 w-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8 relative">

          {[
            {
              label: "Total Users",
              value: users.length,
              icon: "ri-group-line",
              color:
                "from-blue-500 to-cyan-500",
              bg: "bg-blue-500/10",
            },
            {
              label: "Administrators",
              value: users.filter(
                (u) => u.role === "ADMIN"
              ).length,
              icon: "ri-shield-user-line",
              color:
                "from-pink-500 to-fuchsia-500",
              bg: "bg-pink-500/10",
            },
            {
              label: "Customers",
              value: users.filter(
                (u) => u.role === "USER"
              ).length,
              icon: "ri-user-3-line",
              color:
                "from-green-500 to-emerald-500",
              bg: "bg-green-500/10",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/4 backdrop-blur-xl p-5 hover:-translate-y-1 transition-all duration-300"
            >

              {/* Glow */}
              <div
                className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20 bg-linear-to-br ${stat.color}`}
              ></div>

              <div
                className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center border border-white/10 mb-5`}
              >
                <div
                  className={`w-10 h-10 rounded-xl bg-linear-to-br ${stat.color} flex items-center justify-center shadow-lg`}
                >
                  <i
                    className={`${stat.icon} text-white text-xl`}
                  ></i>
                </div>
              </div>

              <h2 className="text-3xl font-black">
                {stat.value}
              </h2>

              <p className="text-gray-400 text-sm mt-1">
                {stat.label}
              </p>

              <div
                className={`absolute bottom-0 left-0 h-1 w-full bg-linear-to-r ${stat.color}`}
              ></div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="relative rounded-4xl border border-white/10 bg-white/4 backdrop-blur-xl overflow-hidden">

          {/* Table Header */}
          <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">
                All Users
              </h2>

              <p className="text-gray-400 text-sm mt-1">
                Manage platform users and roles
              </p>
            </div>

            <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/3 border border-white/5">
              <i className="ri-database-2-line text-pink-400"></i>

              <span className="text-sm text-gray-300">
                Live Data
              </span>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">

              <thead className="bg-white/3 border-b border-white/5">
                <tr>
                  {[
                    "User",
                    "Email",
                    "Phone",
                    "Role",
                    "Joined",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-6 py-4 text-left text-xs font-semibold tracking-wider uppercase text-gray-500"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-white/5">

                {loading ? (
                  [...Array(5)].map((_, i) => (
                    <tr key={i}>
                      {[...Array(5)].map((_, j) => (
                        <td
                          key={j}
                          className="px-6 py-5"
                        >
                          <div className="h-4 bg-white/10 rounded animate-pulse"></div>
                        </td>
                      ))}
                    </tr>
                  ))
                ) : filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-20 text-center"
                    >
                      <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center mx-auto mb-5">
                        <i className="ri-user-search-line text-4xl text-gray-500"></i>
                      </div>

                      <h3 className="text-2xl font-bold">
                        No Users Found
                      </h3>

                      <p className="text-gray-500 text-sm mt-3">
                        Try searching with another keyword.
                      </p>
                    </td>
                  </tr>
                ) : (
                  filtered.map((user) => (
                    <tr
                      key={user.id}
                      className="hover:bg-white/3 transition-all"
                    >

                      {/* User */}
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-4">

                          <div className="relative">
                            <div className="w-12 h-12 rounded-2xl bg-linear-to-br from-pink-500 to-violet-600 flex items-center justify-center shadow-lg">
                              <span className="text-white font-bold">
                                {user.name
                                  ?.charAt(0)
                                  .toUpperCase()}
                              </span>
                            </div>

                            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-400 border-2 border-[#0b1120] rounded-full"></div>
                          </div>

                          <div>
                            <p className="font-semibold text-white">
                              {user.name}
                            </p>

                            <p className="text-xs text-gray-500 mt-1">
                              ID #{user.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Email */}
                      <td className="px-6 py-5">
                        <p className="text-sm text-gray-300">
                          {user.email}
                        </p>
                      </td>

                      {/* Phone */}
                      <td className="px-6 py-5">
                        <p className="text-sm text-gray-400">
                          {user.phone || "—"}
                        </p>
                      </td>

                      {/* Role */}
                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border
                          ${
                            user.role === "ADMIN"
                              ? "bg-pink-500/10 border-pink-500/20 text-pink-400"
                              : "bg-white/5 border-white/10 text-gray-300"
                          }`}
                        >
                          <i
                            className={
                              user.role === "ADMIN"
                                ? "ri-shield-star-line"
                                : "ri-user-3-line"
                            }
                          ></i>

                          {user.role}
                        </span>
                      </td>

                      {/* Joined */}
                      <td className="px-6 py-5">
                        <p className="text-sm text-gray-500">
                          {user.createdAt
                            ? new Date(
                                user.createdAt
                              ).toLocaleDateString(
                                "en-IN"
                              )
                            : "—"}
                        </p>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}