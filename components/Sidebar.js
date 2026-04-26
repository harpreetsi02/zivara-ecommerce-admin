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
    <aside className="fixed left-0 top-0 h-full w-60 bg-gray-900 border-r border-gray-800 flex flex-col z-40">

      {/* Logo */}
      <div className="px-6 py-5 border-b border-gray-800">
        <h1 className="text-white font-bold text-xl tracking-widest">ZIVARA</h1>
        <p className="text-gray-500 text-xs mt-0.5">Admin Panel</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href}>
              <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer ${
                isActive
                  ? "bg-pink-500/10 text-pink-400 border border-pink-500/20"
                  : "text-gray-400 hover:bg-gray-800 hover:text-white"
              }`}>
                <i className={`${item.icon} text-lg`}></i>
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Admin Info + Logout */}
      <div className="px-4 py-4 border-t border-gray-800">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-pink-500/20 flex items-center justify-center">
            <span className="text-pink-400 text-sm font-bold">
              {admin?.name?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <p className="text-white text-xs font-medium">{admin?.name}</p>
            <p className="text-gray-500 text-xs">Administrator</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-gray-400 hover:bg-red-500/10 hover:text-red-400 transition-all text-sm"
        >
          <i className="ri-logout-box-line"></i>
          Logout
        </button>
      </div>

    </aside>
  );
}