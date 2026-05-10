"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAdminAuth } from "@/context/AdminAuthContext";

const navItems = [
  { label: "Dashboard", icon: "ri-dashboard-line", href: "/dashboard" },
  { label: "Products", icon: "ri-shopping-bag-line", href: "/products" },
  { label: "Orders", icon: "ri-file-list-3-line", href: "/orders" },
  { label: "Users", icon: "ri-group-line", href: "/users" },
  { label: "Settings", icon: "ri-settings-line", href: "/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { admin, logout } = useAdminAuth();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-linear-to-b from-[#0b0f19] via-[#111827] to-[#0b1120] border-r border-white/10 backdrop-blur-xl flex flex-col z-50 overflow-hidden">

      {/* Glow Effects */}
      <div className="absolute -top-20 -left-[15 w-52 h-52 bg-pink-500/20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-25 -right-15 w-60 h-60 bg-violet-500/20 rounded-full blur-3xl"></div>

      {/* Logo */}
      <div className="relative px-7 py-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-linear-to-br from-pink-500 to-violet-500 flex items-center justify-center shadow-lg shadow-pink-500/20">
            <i className="ri-flashlight-fill text-white text-xl"></i>
          </div>

          <div>
            <h1 className="text-white font-extrabold text-2xl tracking-[0.2em]">
              ZIVARA
            </h1>
            <p className="text-gray-400 text-xs tracking-wide">
              Premium Admin Panel
            </p>
          </div>
        </div>
      </div>

      {/* Search Box */}
      <div className="px-5 py-5">
        <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 focus-within:border-pink-500/40 transition-all">
          <i className="ri-search-line text-gray-400"></i>
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-sm text-white placeholder:text-gray-500 w-full"
          />
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 space-y-2 overflow-y-auto relative">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);

          return (
            <Link key={item.href} href={item.href}>
              <div
                className={`group relative flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 cursor-pointer overflow-hidden
                ${
                  isActive
                    ? "bg-linear-to-r from-pink-500/20 to-violet-500/20 border border-pink-500/20 text-white shadow-lg shadow-pink-500/10"
                    : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                {/* Active Glow */}
                {isActive && (
                  <div className="absolute left-0 top-2 bottom-2 w-1 rounded-full bg-linear-to-b from-pink-500 to-violet-500"></div>
                )}

                {/* Icon */}
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all
                  ${
                    isActive
                      ? "bg-linear-to-br from-pink-500 to-violet-500 text-white shadow-md"
                      : "bg-white/5 group-hover:bg-white/10"
                  }`}
                >
                  <i className={item.icon}></i>
                </div>

                {/* Text */}
                <div className="flex flex-col">
                  <span className="text-sm font-semibold tracking-wide">
                    {item.label}
                  </span>

                  <span className="text-[11px] text-gray-500">
                    Manage {item.label.toLowerCase()}
                  </span>
                </div>

                {/* Arrow */}
                <i
                  className={`ri-arrow-right-s-line ml-auto text-lg transition-all ${
                    isActive
                      ? "text-pink-400"
                      : "text-gray-600 group-hover:text-white"
                  }`}
                ></i>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="relative p-4 border-t border-white/10 bg-white/2 backdrop-blur-md">

        {/* Admin Card */}
        <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-3 mb-4">
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-linear-to-br from-pink-500 to-violet-500 flex items-center justify-center shadow-lg">
              <span className="text-white text-lg font-bold">
                {admin?.name?.charAt(0).toUpperCase()}
              </span>
            </div>

            {/* Online Dot */}
            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-400 border-2 border-[#111827] rounded-full"></div>
          </div>

          <div className="flex-1">
            <p className="text-white text-sm font-semibold">
              {admin?.name}
            </p>

            <p className="text-gray-400 text-xs">
              Super Administrator
            </p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="group w-full flex items-center justify-center gap-3 px-4 py-3 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300"
        >
          <i className="ri-logout-box-r-line text-lg group-hover:translate-x-1 transition-transform"></i>

          <span className="text-sm font-medium">
            Logout Account
          </span>
        </button>
      </div>
    </aside>
  );
}

