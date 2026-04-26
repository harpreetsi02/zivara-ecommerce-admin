"use client";

import { useState } from "react";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const { login } = useAdminAuth();
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      await login(form.email, form.password);
      router.push("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">

        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white tracking-widest">ZIVARA</h1>
          <p className="text-gray-500 text-sm mt-1">Admin Panel</p>
        </div>

        {/* Card */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">

          <h2 className="text-white text-base font-semibold mb-5">Sign in to continue</h2>

          <div className="space-y-4">
            <div>
              <p className="text-xs text-gray-400 mb-1.5">Email</p>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                placeholder="admin@zivara.com"
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-pink-500 transition-all"
              />
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1.5">Password</p>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                placeholder="Enter password"
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-pink-500 transition-all"
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              />
            </div>
          </div>

          {error && (
            <div className="mt-3 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
              <p className="text-xs text-red-400">{error}</p>
            </div>
          )}

          <button
            onClick={handleLogin}
            disabled={loading}
            className={`mt-5 w-full py-3 rounded-xl text-sm font-semibold transition-all ${
              loading ? "bg-gray-700 text-gray-400" : "bg-pink-500 text-white hover:bg-pink-600"
            }`}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

        </div>

        <p className="text-center text-xs text-gray-600 mt-4">
          Zivara Admin • Restricted Access
        </p>

      </div>
    </div>
  );
}