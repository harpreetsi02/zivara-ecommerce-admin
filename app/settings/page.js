"use client";

import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { userAPI } from "@/utils/api";
import { useRouter } from "next/navigation";
import 'remixicon/fonts/remixicon.css'

export default function AdminSettingsPage() {
  const { admin, logout } = useAdminAuth();
  const router = useRouter();
  const [form, setForm] = useState({ current: "", newPass: "", confirm: "" });
  const [show, setShow] = useState({ current: false, newPass: false, confirm: false });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChangePassword = async () => {
    if (!form.current || !form.newPass || !form.confirm) {
      setError("Please fill all fields"); return;
    }
    if (form.newPass.length < 8) {
      setError("Password must be at least 8 characters"); return;
    }
    if (form.newPass !== form.confirm) {
      setError("Passwords do not match"); return;
    }
    setLoading(true);
    setError("");
    try {
      await userAPI.changePassword({
        currentPassword: form.current,
        newPassword: form.newPass,
      });
      setSuccess("Password updated successfully!");
      setForm({ current: "", newPass: "", confirm: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-800">Settings</h1>
        <p className="text-sm text-gray-400 mt-0.5">Manage your admin account</p>
      </div>

      <div className="grid grid-cols-2 gap-5">

        {/* Admin Info */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Admin Info</h2>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center">
              <span className="text-pink-500 text-lg font-bold">
                {admin?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">{admin?.name}</p>
              <p className="text-xs text-gray-400">{admin?.email}</p>
              <span className="text-xs bg-pink-100 text-pink-600 px-2 py-0.5 rounded-full mt-1 inline-block">
                {admin?.role}
              </span>
            </div>
          </div>
          <button
            onClick={() => { logout(); router.push("/login"); }}
            className="w-full py-2.5 border border-red-200 text-red-500 rounded-xl text-sm font-medium hover:bg-red-50 transition-all"
          >
            <i className="ri-logout-box-line mr-2"></i>
            Logout
          </button>
        </div>

        {/* Change Password */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Change Password</h2>
          <div className="space-y-3">
            {[
              { key: "current", label: "Current Password" },
              { key: "newPass", label: "New Password" },
              { key: "confirm", label: "Confirm New Password" },
            ].map(({ key, label }) => (
              <div key={key}>
                <label className="text-xs text-gray-400 mb-1 block">{label}</label>
                <div className="flex items-center border border-gray-200 rounded-xl px-3 py-2.5 gap-2">
                  <input
                    type={show[key] ? "text" : "password"}
                    value={form[key]}
                    onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
                    className="flex-1 text-sm outline-none bg-transparent"
                    placeholder={`Enter ${label.toLowerCase()}`}
                  />
                  <i
                    className={`${show[key] ? "ri-eye-off-line" : "ri-eye-line"} text-gray-400 cursor-pointer text-sm`}
                    onClick={() => setShow((p) => ({ ...p, [key]: !p[key] }))}
                  ></i>
                </div>
              </div>
            ))}

            {error && <p className="text-xs text-red-500">{error}</p>}
            {success && <p className="text-xs text-green-600">{success}</p>}

            <button
              onClick={handleChangePassword}
              disabled={loading}
              className={`w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all ${
                loading ? "bg-gray-300" : "bg-pink-500 hover:bg-pink-600"
              }`}
            >
              {loading ? "Updating..." : "Update Password"}
            </button>
          </div>
        </div>

      </div>
    </AdminLayout>
  );
}