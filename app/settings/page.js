"use client";

import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { useRouter } from "next/navigation";
import { userAPI } from "@/utils/api";
import "remixicon/fonts/remixicon.css";

export default function AdminSettingsPage() {
  const { admin, logout } = useAdminAuth();
  const router = useRouter();

  const [form, setForm] = useState({
    current: "",
    newPass: "",
    confirm: "",
  });

  const [show, setShow] = useState({
    newPass: false,
    confirm: false,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChangePassword = async () => {
    if (!form.current || !form.newPass || !form.confirm) {
      setError("Please fill all fields");
      return;
    }

    if (form.newPass.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    if (form.newPass !== form.confirm) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await userAPI.changePassword({
        currentPassword: form.current,
        newPassword: form.newPass,
      });

      setSuccess("Password updated successfully!");

      setForm({
        current: "",
        newPass: "",
        confirm: "",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#0b1120] text-white p-12 pl-20 relative overflow-hidden">

        {/* Background Glow */}
        <div className="absolute -top-30 -right-30 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl"></div>

        <div className="absolute -bottom-25 -left-25 w-80 h-80 bg-violet-500/20 rounded-full blur-3xl"></div>

        {/* Header */}
        <div className="relative mb-8">
          <p className="text-pink-400 text-xs tracking-[0.3em] uppercase font-semibold mb-2">
            Account Settings
          </p>

          <h1 className="text-4xl font-black">
            Admin Preferences
          </h1>

          <p className="text-gray-400 text-sm mt-2">
            Manage your account security and administrator profile.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 relative">

          {/* Profile Card */}
          <div className="rounded-4xl border border-white/10 bg-white/4 backdrop-blur-xl overflow-hidden relative">

            {/* Glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl"></div>

            {/* Cover */}
            <div className="h-36 bg-linear-to-r from-pink-500 via-fuchsia-500 to-violet-600 relative">

              <div className="absolute inset-0 bg-black/10"></div>

              <div className="absolute -bottom-12 left-8">
                <div className="w-24 h-24 rounded-3xl bg-[#0b1120] border-4 border-[#0b1120] p-1 shadow-2xl">
                  <div className="w-full h-full rounded-[20px] bg-linear-to-br from-pink-500 to-violet-600 flex items-center justify-center">
                    <span className="text-3xl font-black text-white">
                      {admin?.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="pt-16 px-8 pb-8">

              <div className="mb-8">
                <h2 className="text-2xl font-black text-white">
                  {admin?.name}
                </h2>

                <p className="text-gray-400 mt-1">
                  {admin?.email}
                </p>

                <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20">
                  <i className="ri-shield-star-line text-pink-400"></i>

                  <span className="text-sm font-medium text-pink-300">
                    {admin?.role}
                  </span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-8">

                {[
                  {
                    icon: "ri-shield-check-line",
                    label: "Security",
                    value: "High",
                  },
                  {
                    icon: "ri-time-line",
                    label: "Session",
                    value: "Active",
                  },
                  {
                    icon: "ri-database-2-line",
                    label: "Access",
                    value: "Full",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-white/3 border border-white/5 p-4 text-center"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mx-auto mb-3">
                      <i className={`${item.icon} text-pink-400`}></i>
                    </div>

                    <p className="text-xs text-gray-500">
                      {item.label}
                    </p>

                    <p className="text-sm font-semibold mt-1">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Logout */}
              <button
                onClick={() => {
                  logout();
                  router.push("/login");
                }}
                className="group w-full py-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300 font-semibold"
              >
                <span className="flex items-center justify-center gap-2">
                  <i className="ri-logout-box-r-line text-lg group-hover:translate-x-1 transition-transform"></i>
                  Logout Account
                </span>
              </button>
            </div>
          </div>

          {/* Password Card */}
          <div className="rounded-4xl border border-white/10 bg-white/4 backdrop-blur-xl p-8 relative overflow-hidden">

            {/* Glow */}
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-violet-500/10 rounded-full blur-3xl"></div>

            {/* Header */}
            <div className="mb-8">
              <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-pink-500 to-violet-600 flex items-center justify-center shadow-xl shadow-pink-500/20 mb-5">
                <i className="ri-lock-password-line text-white text-2xl"></i>
              </div>

              <h2 className="text-3xl font-black">
                Change Password
              </h2>

              <p className="text-gray-400 text-sm mt-2">
                Keep your account secure with a strong password.
              </p>
            </div>

            {/* Inputs */}
            <div className="space-y-5">

              {[
                {
                  key: "current",
                  label: "Current Password",
                  icon: "ri-lock-line",
                },
                {
                  key: "newPass",
                  label: "New Password",
                  icon: "ri-key-2-line",
                },
                {
                  key: "confirm",
                  label: "Confirm Password",
                  icon: "ri-shield-keyhole-line",
                },
              ].map(({ key, label, icon }) => (
                <div key={key}>
                  <label className="text-xs uppercase tracking-wide text-gray-500 mb-2 block">
                    {label}
                  </label>

                  <div className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/3 px-4 py-4 focus-within:border-pink-500/30 transition-all">

                    <i className={`${icon} text-gray-500 group-focus-within:text-pink-400 transition-all`}></i>

                    <input
                      type={key === "current" || !show[key] ? "password" : "text"}
                      value={form[key]}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          [key]: e.target.value,
                        }))
                      }
                      placeholder={`Enter ${label.toLowerCase()}`}
                      className="flex-1 bg-transparent outline-none text-sm text-white placeholder:text-gray-500"
                    />

                    {key !== "current" && (
                    <button
                      type="button"
                      onClick={() =>
                        setShow((p) => ({
                          ...p,
                          [key]: !p[key],
                        }))
                      }
                      className="text-gray-500 hover:text-pink-400 transition-all"
                    >
                      <i
                        className={
                          show[key]
                            ? "ri-eye-off-line"
                            : "ri-eye-line"
                        }
                      ></i>
                    </button>
                    )}
                  </div>
                </div>
              ))}

              {/* Alerts */}
              {error && (
                <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-4">
                  <div className="flex items-start gap-3">
                    <i className="ri-error-warning-line text-red-400 text-lg"></i>

                    <p className="text-sm text-red-300">
                      {error}
                    </p>
                  </div>
                </div>
              )}

              {success && (
                <div className="rounded-2xl border border-green-500/20 bg-green-500/10 px-4 py-4">
                  <div className="flex items-start gap-3">
                    <i className="ri-checkbox-circle-line text-green-400 text-lg"></i>

                    <p className="text-sm text-green-300">
                      {success}
                    </p>
                  </div>
                </div>
              )}

              {/* Password Strength */}
              <div className="rounded-2xl bg-white/3 border border-white/5 p-5">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm text-gray-400">
                    Password Strength
                  </p>

                  <p className="text-sm text-green-400 font-semibold">
                    Strong
                  </p>
                </div>

                <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full w-[82%] rounded-full bg-linear-to-r from-green-400 to-emerald-500"></div>
                </div>

                <p className="text-xs text-gray-500 mt-3">
                  Use uppercase letters, numbers and symbols for better security.
                </p>
              </div>

              {/* Button */}
              <button
                onClick={handleChangePassword}
                disabled={loading}
                className={`group relative overflow-hidden w-full py-4 rounded-2xl font-semibold transition-all duration-300
                ${
                  loading
                    ? "bg-white/10 text-gray-500 cursor-not-allowed"
                    : "bg-linear-to-r from-pink-500 via-fuchsia-500 to-violet-600 text-white hover:scale-[1.02] hover:shadow-2xl hover:shadow-pink-500/30"
                }`}
              >

                {!loading && (
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
                )}

                <span className="relative flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <i className="ri-loader-4-line animate-spin"></i>
                      Updating...
                    </>
                  ) : (
                    <>
                      <i className="ri-shield-check-line"></i>
                      Update Password
                    </>
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
